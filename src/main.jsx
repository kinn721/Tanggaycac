import React, { useEffect, useState } from "react";
import { supabase } from "./supabase";
import "./style.css";

const demoStories = [
  {
    id: "demo1",
    title: "Mùa Hạ Đi Qua Thành Phố",
    author: "Mộc Miên",
    genre: "Tình cảm",
    synopsis: "Có những người xuất hiện trong đời chỉ để khiến mùa hè trở nên đáng nhớ.",
    cover_url: "",
    status: "Đang viết",
  },
  {
    id: "demo2",
    title: "Sau Cánh Cửa Màu Xanh",
    author: "Lam",
    genre: "Bí ẩn",
    synopsis: "Một căn phòng bị khóa và những bí mật không ai muốn nhắc đến.",
    cover_url: "",
    status: "Hoàn thành",
  },
  {
    id: "demo3",
    title: "Ngày Ta Gặp Lại",
    author: "An Nhiên",
    genre: "Đam mỹ",
    synopsis: "Cuộc gặp gỡ tưởng như tình cờ, lại là khởi đầu của một câu chuyện.",
    cover_url: "",
    status: "Đang viết",
  },
  {
    id: "demo4",
    title: "Kẻ Đứng Sau Màn Đêm",
    author: "Thất Nguyệt",
    genre: "Trinh thám",
    synopsis: "Sự thật luôn có giá. Và đôi khi, người tìm ra nó phải trả giá.",
    cover_url: "",
    status: "Đang viết",
  },
];

const genres = [
  "Tất cả",
  "Tình cảm",
  "Đam mỹ",
  "Bách hợp",
  "Fantasy",
  "Bí ẩn",
  "Trinh thám",
  "Kinh dị",
  "Đời thường",
];

function App() {
  const [stories, setStories] = useState(demoStories);
  const [genre, setGenre] = useState("Tất cả");
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);
  const [user, setUser] = useState(null);
  const [modal, setModal] = useState("");
  const [authMode, setAuthMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showWrite, setShowWrite] = useState(false);

  const [newStory, setNewStory] = useState({
    title: "",
    synopsis: "",
    genre: "Tình cảm",
  });

  useEffect(() => {
    getStories();

    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user || null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function getStories() {
    const { data, error } = await supabase
      .from("stories")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data && data.length > 0) {
      setStories(data);
    }
  }

  const filteredStories = stories.filter((story) => {
    const matchesGenre =
      genre === "Tất cả" ||
      story.genre === genre ||
      story.genres?.includes?.(genre);

    const text = `${story.title || ""} ${story.author || ""} ${
      story.synopsis || ""
    }`.toLowerCase();

    return matchesGenre && text.includes(search.toLowerCase());
  });

  async function handleAuth(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (authMode === "register") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) throw error;

        setMessage("Đăng ký thành công! Hãy kiểm tra email nếu cần xác nhận.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        setModal("");
      }
    } catch (error) {
      setMessage(error.message);
    }

    setLoading(false);
  }

  async function logout() {
    await supabase.auth.signOut();
    setUser(null);
  }

  async function publishStory(e) {
    e.preventDefault();

    if (!user) {
      setModal("auth");
      setAuthMode("login");
      return;
    }

    setLoading(true);
    setMessage("");

    const { error } = await supabase.from("stories").insert({
      title: newStory.title,
      synopsis: newStory.synopsis,
      genre: newStory.genre,
      author_id: user.id,
      status: "Đang viết",
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Đã tạo truyện thành công!");
      setShowWrite(false);
      setNewStory({ title: "", synopsis: "", genre: "Tình cảm" });
      getStories();
    }

    setLoading(false);
  }

  return (
    <div className={`app ${dark ? "dark" : ""}`}>
      <header className="topbar">
        <a className="brand" href="#">
          <span className="brand-mark">T</span>
          <span>TÀNG GÂY CÁC</span>
        </a>

        <nav className="nav">
          <a href="#discover">Khám phá</a>
          <a href="#genres">Thể loại</a>
          <a href="#ranking">Xếp hạng</a>
        </nav>

        <div className="header-actions">
          <button
            className="icon-btn"
            onClick={() => setDark(!dark)}
            title="Đổi giao diện"
          >
            {dark ? "☀️" : "🌙"}
          </button>

          {user ? (
            <>
              <button className="write-btn" onClick={() => setShowWrite(true)}>
                ✍ Viết truyện
              </button>
              <button className="account-btn" onClick={logout}>
                Đăng xuất
              </button>
            </>
          ) : (
            <>
              <button
                className="login-btn"
                onClick={() => {
                  setAuthMode("login");
                  setModal("auth");
                }}
              >
                Đăng nhập
              </button>
              <button
                className="write-btn"
                onClick={() => {
                  setAuthMode("register");
                  setModal("auth");
                }}
              >
                Đăng ký
              </button>
            </>
          )}
        </div>
      </header>

      <main>
        <section className="hero" id="discover">
          <div className="hero-content">
            <div className="eyebrow">CỘNG ĐỒNG SÁNG TÁC & ĐỌC TRUYỆN</div>

            <h1>
              Những câu chuyện
              <br />
              <span>bắt đầu từ bạn.</span>
            </h1>

            <p>
              Đọc những câu chuyện bạn yêu thích.
              <br />
              Viết nên thế giới của riêng mình.
            </p>

            <div className="hero-buttons">
              <a href="#stories" className="primary-btn">
                Khám phá truyện →
              </a>

              <button
                className="secondary-btn"
                onClick={() => setShowWrite(true)}
              >
                ✍ Bắt đầu viết
              </button>
            </div>
          </div>

          <div className="hero-decoration">
            <div className="floating-card card-one">
              <span>📖</span>
              <small>Stories</small>
            </div>
            <div className="floating-card card-two">
              <span>✦</span>
              <small>Creativity</small>
            </div>
            <div className="hero-orb"></div>
          </div>
        </section>

        <section className="search-section">
          <div className="search-box">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Tìm truyện, tác giả..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </section>

        <section className="genres-section" id="genres">
          <div className="section-heading">
            <div>
              <small>CHỌN THEO SỞ THÍCH</small>
              <h2>Thể loại</h2>
            </div>
          </div>

          <div className="genre-list">
            {genres.map((item) => (
              <button
                key={item}
                className={`genre-pill ${genre === item ? "active" : ""}`}
                onClick={() => setGenre(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="stories-section" id="stories">
          <div className="section-heading">
            <div>
              <small>GÓC ĐỌC CỦA BẠN</small>
              <h2>Khám phá truyện</h2>
            </div>
            <span className="story-count">{filteredStories.length} truyện</span>
          </div>

          <div className="story-grid">
            {filteredStories.map((story, index) => (
              <article className="story-card" key={story.id}>
                <div className={`story-cover cover-${index % 4}`}>
                  {story.cover_url ? (
                    <img src={story.cover_url} alt={story.title} />
                  ) : (
                    <div className="cover-placeholder">
                      <span>✦</span>
                      <small>TÀNG GÂY CÁC</small>
                    </div>
                  )}
                  <span className="story-genre">{story.genre || "Khác"}</span>
                </div>

                <div className="story-info">
                  <h3>{story.title}</h3>
                  <p className="story-author">
                    {story.author || story.pen_name || "Tác giả"}
                  </p>
                  <p className="story-description">
                    {story.synopsis || "Một câu chuyện đang chờ bạn khám phá."}
                  </p>
                  <div className="story-meta">
                    <span>{story.status || "Đang viết"}</span>
                    <span>♡</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredStories.length === 0 && (
            <div className="empty-state">
              <span>✦</span>
              <h3>Chưa tìm thấy truyện</h3>
              <p>Hãy thử từ khóa hoặc thể loại khác nhé.</p>
            </div>
          )}
        </section>

        <section className="ranking-section" id="ranking">
          <div className="section-heading">
            <div>
              <small>ĐƯỢC CỘNG ĐỒNG QUAN TÂM</small>
              <h2>Bảng xếp hạng</h2>
            </div>
          </div>

          <div className="ranking-list">
            {stories.slice(0, 5).map((story, index) => (
              <div className="ranking-item" key={story.id}>
                <span className={`rank-number rank-${index + 1}`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <strong>{story.title}</strong>
                  <small>{story.author || "Tác giả"}</small>
                </div>
                <span className="rank-heart">♡</span>
              </div>
            ))}
          </div>
        </section>

        <section className="author-banner">
          <div>
            <small>GỬI CÂU CHUYỆN CỦA BẠN ĐẾN THẾ GIỚI</small>
            <h2>Không cần phải là nhà văn.</h2>
            <p>Chỉ cần bạn có một câu chuyện muốn kể.</p>
          </div>
          <button className="primary-btn" onClick={() => setShowWrite(true)}>
            Bắt đầu sáng tác →
          </button>
        </section>
      </main>

      <footer className="footer">
        <div className="brand">
          <span className="brand-mark">T</span>
          <span>TÀNG GÂY CÁC</span>
        </div>
        <p>Không gian dành cho những câu chuyện.</p>
        <small>© TÀNG GÂY CÁC · Community Fiction Platform</small>
      </footer>

      {/* ĐĂNG NHẬP / ĐĂNG KÝ */}
      {modal === "auth" && (
        <div className="modal-overlay" onClick={() => setModal("")}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModal("")}>
              ×
            </button>

            <div className="modal-logo">T</div>
            <h2>{authMode === "login" ? "Chào mừng trở lại" : "Tạo tài khoản"}</h2>
            <p>
              {authMode === "login"
                ? "Tiếp tục hành trình đọc và viết của bạn."
                : "Tham gia cộng đồng TÀNG GÂY CÁC."}
            </p>

            <form onSubmit={handleAuth}>
              <label>Email</label>
              <input
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label>Mật khẩu</label>
              <input
                type="password"
                placeholder="Mật khẩu"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
              />

              <button className="primary-btn full-btn" disabled={loading}>
                {loading
                  ? "Đang xử lý..."
                  : authMode === "login"
                  ? "Đăng nhập"
                  : "Đăng ký"}
              </button>
            </form>

            {message && <p className="form-message">{message}</p>}

            <div className="switch-auth">
              {authMode === "login" ? "Chưa có tài khoản?" : "Đã có tài khoản?"}
              <button
                onClick={() =>
                  setAuthMode(authMode === "login" ? "register" : "login")
                }
              >
                {authMode === "login" ? "Đăng ký" : "Đăng nhập"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TẠO TRUYỆN */}
      {showWrite && (
        <div className="modal-overlay" onClick={() => setShowWrite(false)}>
          <div className="modal write-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowWrite(false)}>
              ×
            </button>

            <h2>Truyện mới</h2>
            <p>Bắt đầu xây dựng câu chuyện của bạn.</p>

            <form onSubmit={publishStory}>
              <label>Tên truyện</label>
              <input
                value={newStory.title}
                onChange={(e) =>
                  setNewStory({ ...newStory, title: e.target.value })
                }
                placeholder="Tên câu chuyện..."
                required
              />

              <label>Thể loại</label>
              <select
                value={newStory.genre}
                onChange={(e) =>
                  setNewStory({ ...newStory, genre: e.target.value })
                }
              >
                {genres.filter((g) => g !== "Tất cả").map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>

              <label>Giới thiệu</label>
              <textarea
                rows="4"
                value={newStory.synopsis}
                onChange={(e) =>
                  setNewStory({ ...newStory, synopsis: e.target.value })
                }
                placeholder="Giới thiệu câu chuyện của bạn..."
              />

              <button className="primary-btn full-btn" disabled={loading}>
                {loading ? "Đang tạo..." : "Tạo truyện"}
              </button>
            </form>

            {message && <p className="form-message">{message}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

import { useState, useEffect } from "react";
import { supabase } from "./supabase";

export default function App() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    getStories();

    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user || null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  async function getStories() {
    const { data, error } = await supabase
      .from("stories")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) setStories(data || []);
    setLoading(false);
  }

  async function signIn() {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      setShowLogin(false);
    }
  }

  async function signUp() {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Đăng ký thành công! Hãy kiểm tra email nếu được yêu cầu xác nhận.");
      setShowLogin(false);
    }
  }

  async function signOut() {
    await supabase.auth.signOut();
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">TÀNG GÂY CÁC</div>

        <nav>
          <a href="#home">Trang chủ</a>
          <a href="#stories">Truyện</a>
          <a href="#ranking">Xếp hạng</a>
        </nav>

        {user ? (
          <button onClick={signOut}>Đăng xuất</button>
        ) : (
          <button onClick={() => setShowLogin(true)}>Đăng nhập</button>
        )}
      </header>

      <main id="home">
        <section className="hero">
          <div>
            <p className="hero-label">COMMUNITY FICTION PLATFORM</p>
            <h1>
              Nơi câu chuyện
              <br />
              <span>bắt đầu.</span>
            </h1>
            <p>
              Đọc những câu chuyện bạn yêu thích.
              <br />
              Viết nên thế giới của riêng bạn.
            </p>

            <a href="#stories" className="hero-button">
              Khám phá truyện
            </a>
          </div>
        </section>

        <section className="section" id="stories">
          <div className="section-heading">
            <div>
              <p className="section-label">DISCOVER</p>
              <h2>Truyện dành cho bạn</h2>
            </div>
          </div>

          {loading ? (
            <p>Đang tải truyện...</p>
          ) : stories.length === 0 ? (
            <div className="empty-state">
              <h3>Chưa có truyện nào</h3>
              <p>
                Những câu chuyện đầu tiên sẽ xuất hiện tại đây.
              </p>
            </div>
          ) : (
            <div className="story-grid">
              {stories.map((story) => (
                <article className="story-card" key={story.id}>
                  <div className="story-cover">
                    {story.cover_url ? (
                      <img src={story.cover_url} alt={story.title} />
                    ) : (
                      <div className="cover-placeholder">
                        TÀNG GÂY CÁC
                      </div>
                    )}
                  </div>

                  <div className="story-info">
                    <h3>{story.title}</h3>
                    <p>{story.author_name || "Tác giả"}</p>
                    <p className="story-description">
                      {story.description || story.synopsis || ""}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="writer-section">
          <div>
            <p className="section-label">YOUR STORY</p>
            <h2>Viết câu chuyện của bạn.</h2>
            <p>
              Chia sẻ thế giới trong trí tưởng tượng của bạn
              với cộng đồng độc giả.
            </p>
          </div>

          <button onClick={() => setShowLogin(true)}>
            Bắt đầu viết →
          </button>
        </section>
      </main>

      <footer>
        <div className="logo">TÀNG GÂY CÁC</div>
        <p>Đọc · Viết · Chia sẻ</p>
        <p>© 2026 Tàng Gây Các</p>
      </footer>

      {showLogin && (
        <div className="modal-overlay" onClick={() => setShowLogin(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setShowLogin(false)}
            >
              ×
            </button>

            <h2>Chào mừng đến với Tàng Gây Các</h2>
            <p>Đăng nhập hoặc tạo tài khoản để tiếp tục.</p>

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="primary-button" onClick={signIn}>
              Đăng nhập
            </button>

            <button className="secondary-button" onClick={signUp}>
              Tạo tài khoản
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

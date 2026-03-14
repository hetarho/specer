import { removeToken, type User } from "../shared/auth";

interface Props {
  user: User;
  onLogout: () => void;
}

export default function HomePage({ user, onLogout }: Props) {
  const handleLogout = () => {
    removeToken();
    onLogout();
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>환영합니다!</h1>
        <div style={styles.info}>
          <p style={styles.row}>
            <span style={styles.label}>닉네임</span>
            <span>{user.nickname}</span>
          </p>
          <p style={styles.row}>
            <span style={styles.label}>아이디</span>
            <span>{user.loginId}</span>
          </p>
        </div>
        <button onClick={handleLogout} style={styles.button}>
          로그아웃
        </button>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
  },
  card: {
    width: 360,
    padding: 32,
    borderRadius: 12,
    border: "1px solid #e0e0e0",
    background: "#fff",
    textAlign: "center",
  },
  title: {
    margin: "0 0 24px",
    fontSize: 24,
    color: "#111",
  },
  info: {
    marginBottom: 24,
    padding: 16,
    borderRadius: 8,
    background: "#f9fafb",
    textAlign: "left",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    margin: "8px 0",
    fontSize: 15,
    color: "#333",
  },
  label: {
    fontWeight: 600,
    color: "#666",
  },
  button: {
    width: "100%",
    padding: "12px 0",
    fontSize: 15,
    fontWeight: 600,
    color: "#dc2626",
    background: "#fff",
    border: "1px solid #dc2626",
    borderRadius: 8,
    cursor: "pointer",
  },
};

const Footer = () => {
    return (
        <footer className="glass-panel" style={{ padding: '2rem 1.5rem', textAlign: 'center', color: 'hsl(var(--text-muted))', marginTop: '4rem', borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0', borderBottom: 'none' }}>
            <p style={{ marginBottom: '0.5rem', fontWeight: 600, color: 'white' }}>Built with ❤️ for community impact</p>
            <p style={{ fontSize: '0.9rem' }}>© {new Date().getFullYear()} CivicResolve • Privacy • Terms</p>
        </footer>
    );
};

export default Footer;

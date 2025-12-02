import React, { useState } from 'react';

const ModernBlogSite = () => {

  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNav, setActiveNav] = useState('home');

  
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

 
  const containerStyle = {
    minHeight: '100vh',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    backgroundColor: darkMode ? '#0f172a' : '#ffffff',
    color: darkMode ? '#e2e8f0' : '#1e293b',
    transition: 'all 0.3s ease',
    lineHeight: 1.6
  };


  const contentWrapper = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px'
  };


  const headerStyle = {
    backgroundColor: darkMode ? '#1e293b' : '#ffffff',
    borderBottom: darkMode ? '1px solid #334155' : '1px solid #e2e8f0',
    padding: '24px 0',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    boxShadow: darkMode 
      ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' 
      : '0 1px 3px rgba(0, 0, 0, 0.05)'
  };


  const headerContentStyle = {
    ...contentWrapper,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '20px'
  };

 
  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '24px',
    fontWeight: 700,
    color: darkMode ? '#ffffff' : '#1e293b',
    textDecoration: 'none'
  };

  const navStyle = {
    display: 'flex',
    gap: '32px',
    alignItems: 'center'
  };

 
  const navItemStyle = (isActive) => ({
    color: isActive ? '#3b82f6' : (darkMode ? '#cbd5e1' : '#64748b'),
    textDecoration: 'none',
    fontWeight: isActive ? 600 : 500,
    fontSize: '16px',
    padding: '8px 0',
    position: 'relative',
    transition: 'color 0.2s ease'
  });

  
  const activeIndicatorStyle = {
    position: 'absolute',
    bottom: '-12px',
    left: 0,
    right: 0,
    height: '2px',
    backgroundColor: '#3b82f6',
    borderRadius: '2px'
  };

  const heroSectionStyle = {
    padding: '80px 0',
    backgroundColor: darkMode ? '#0f172a' : '#f8fafc',
    borderBottom: darkMode ? '1px solid #334155' : '1px solid #e2e8f0'
  };

  const heroContentStyle = {
    ...contentWrapper,
    textAlign: 'center'
  };

  
  const heroTitleStyle = {
    fontSize: '48px',
    fontWeight: 800,
    lineHeight: 1.2,
    marginBottom: '24px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  };

 
  const heroSubtitleStyle = {
    fontSize: '20px',
    color: darkMode ? '#cbd5e1' : '#64748b',
    maxWidth: '600px',
    margin: '0 auto 40px',
    lineHeight: 1.6
  };

  
  const searchContainerStyle = {
    maxWidth: '500px',
    margin: '0 auto'
  };


  const searchInputStyle = {
    width: '100%',
    padding: '16px 20px',
    fontSize: '16px',
    border: darkMode ? '1px solid #334155' : '1px solid #cbd5e1',
    backgroundColor: darkMode ? '#1e293b' : '#ffffff',
    color: darkMode ? '#e2e8f0' : '#1e293b',
    borderRadius: '12px',
    outline: 'none',
    transition: 'all 0.2s ease'
  };


  const primaryButtonStyle = {
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    fontSize: '16px',
    fontWeight: 600,
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px'
  };

  const secondaryButtonStyle = {
    backgroundColor: 'transparent',
    color: darkMode ? '#e2e8f0' : '#1e293b',
    border: darkMode ? '1px solid #475569' : '1px solid #cbd5e1',
    padding: '12px 24px',
    fontSize: '16px',
    fontWeight: 500,
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px'
  };

  
  const mainContentStyle = {
    padding: '80px 0'
  };

 
  const sectionHeaderStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '48px',
    flexWrap: 'wrap',
    gap: '20px'
  };

  const sectionTitleStyle = {
    fontSize: '32px',
    fontWeight: 700,
    color: darkMode ? '#ffffff' : '#1e293b'
  };

 
  const categoryFilterStyle = {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap'
  };

  const categoryButtonStyle = (isActive) => ({
    padding: '8px 16px',
    borderRadius: '20px',
    border: 'none',
    backgroundColor: isActive ? '#3b82f6' : (darkMode ? '#334155' : '#f1f5f9'),
    color: isActive ? 'white' : (darkMode ? '#cbd5e1' : '#64748b'),
    fontSize: '14px',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  });

 
  const blogGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '32px',
    marginBottom: '64px'
  };

 
  const blogCardStyle = {
    backgroundColor: darkMode ? '#1e293b' : '#ffffff',
    borderRadius: '12px',
    overflow: 'hidden',
    border: darkMode ? '1px solid #334155' : '1px solid #e2e8f0',
    transition: 'all 0.3s ease'
  };


  const cardImageStyle = {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    display: 'block'
  };

 
  const cardContentStyle = {
    padding: '24px'
  };

  const cardCategoryStyle = {
    display: 'inline-block',
    backgroundColor: '#3b82f6',
    color: 'white',
    fontSize: '12px',
    fontWeight: 600,
    padding: '4px 12px',
    borderRadius: '20px',
    marginBottom: '16px'
  };

  const cardTitleStyle = {
    fontSize: '20px',
    fontWeight: 600,
    marginBottom: '12px',
    color: darkMode ? '#ffffff' : '#1e293b',
    lineHeight: 1.4
  };

  const cardExcerptStyle = {
    color: darkMode ? '#94a3b8' : '#64748b',
    fontSize: '14px',
    marginBottom: '20px',
    lineHeight: 1.6
  };

  const cardMetaStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '14px',
    color: darkMode ? '#94a3b8' : '#64748b'
  };


  const authorInfoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  };

  const authorAvatarStyle = {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: darkMode ? '#475569' : '#e2e8f0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 600,
    fontSize: '14px'
  };

 
  const featuredSectionStyle = {
    padding: '64px 0',
    backgroundColor: darkMode ? '#0f172a' : '#f8fafc',
    borderTop: darkMode ? '1px solid #334155' : '1px solid #e2e8f0',
    borderBottom: darkMode ? '1px solid #334155' : '1px solid #e2e8f0'
  };

 
  const newsletterSectionStyle = {
    padding: '64px 0',
    textAlign: 'center'
  };

  const newsletterContainerStyle = {
    ...contentWrapper,
    maxWidth: '600px'
  };

  
  const footerStyle = {
    backgroundColor: darkMode ? '#0f172a' : '#1e293b',
    color: '#cbd5e1',
    padding: '64px 0 32px'
  };

  const footerContentStyle = {
    ...contentWrapper,
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '40px',
    marginBottom: '48px'
  };

  const footerColumnStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  };

  const footerTitleStyle = {
    fontSize: '18px',
    fontWeight: 600,
    color: '#ffffff',
    marginBottom: '8px'
  };

  const footerLinkStyle = {
    color: '#94a3b8',
    textDecoration: 'none',
    fontSize: '14px',
    transition: 'color 0.2s ease'
  };

  const footerBottomStyle = {
    ...contentWrapper,
    paddingTop: '32px',
    borderTop: '1px solid #334155',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px',
    fontSize: '14px',
    color: '#94a3b8'
  };

 
  const blogPosts = [
    {
      id: 1,
      title: "The Future of React Development",
      excerpt: "Exploring the latest features and best practices in modern React development.",
      category: "React",
      author: "Alex Johnson",
      date: "Mar 15, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Mastering CSS Grid Layouts",
      excerpt: "A comprehensive guide to creating responsive layouts with CSS Grid.",
      category: "CSS",
      author: "Sarah Miller",
      date: "Mar 12, 2024",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w-500&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "JavaScript Performance Optimization",
      excerpt: "Advanced techniques to improve your JavaScript application performance.",
      category: "JavaScript",
      author: "Michael Chen",
      date: "Mar 10, 2024",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=500&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "UI/UX Design Principles 2024",
      excerpt: "Latest trends and principles in user interface and experience design.",
      category: "Design",
      author: "Emma Davis",
      date: "Mar 8, 2024",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=500&auto=format&fit=crop"
    },
    {
      id: 5,
      title: "Building APIs with Node.js",
      excerpt: "Complete guide to creating RESTful APIs using Node.js and Express.",
      category: "Backend",
      author: "David Wilson",
      date: "Mar 5, 2024",
      readTime: "10 min read",
      image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=500&auto=format&fit=crop"
    },
    {
      id: 6,
      title: "Mobile First Development Strategy",
      excerpt: "Why mobile-first approach is crucial in modern web development.",
      category: "Mobile",
      author: "Lisa Park",
      date: "Mar 3, 2024",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?w=500&auto=format&fit=crop"
    }
  ];

  const featuredPosts = blogPosts.slice(0, 3);

  return (
    <div style={containerStyle}>
      
      <header style={headerStyle}>
        <div style={headerContentStyle}>
         
          <a href="/" style={logoStyle}>
            
            <span>BlogSpace</span>
          </a>

          
          <nav style={navStyle}>
            {['home', 'articles', 'categories', 'about', 'contact'].map((item) => (
              <a 
                key={item}
                href="#"
                style={navItemStyle(activeNav === item)}
                onClick={() => setActiveNav(item)}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
                {activeNav === item && <div style={activeIndicatorStyle} />}
              </a>
            ))}
            
          
            <button 
              onClick={toggleDarkMode}
              style={secondaryButtonStyle}
            >
              {darkMode ? '☀️ Light' : '🌙 Dark'}
            </button>
            
            
            <button style={primaryButtonStyle}>
              Subscribe
            </button>
          </nav>
        </div>
      </header>

   
      <section style={heroSectionStyle}>
        <div style={heroContentStyle}>
          <h1 style={heroTitleStyle}>
            Discover, Learn & Grow
          </h1>
          <p style={heroSubtitleStyle}>
            Your go-to destination for the latest insights, tutorials, 
            and trends in technology and design.
          </p>
          
          
          <div style={searchContainerStyle}>
            <input
              type="text"
              placeholder="Search articles, tutorials, and guides..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={searchInputStyle}
            />
          </div>
        </div>
      </section>

     
      <section style={featuredSectionStyle}>
        <div style={contentWrapper}>
          <div style={sectionHeaderStyle}>
            <h2 style={sectionTitleStyle}>Featured Articles</h2>
            <div style={categoryFilterStyle}>
              {['All', 'React', 'JavaScript', 'Design', 'Backend'].map((category) => (
                <button 
                  key={category}
                  style={categoryButtonStyle(category === 'All')}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div style={blogGridStyle}>
            {featuredPosts.map((post) => (
              <article key={post.id} style={blogCardStyle}>
                <img 
                  src={post.image} 
                  alt={post.title}
                  style={cardImageStyle}
                />
                <div style={cardContentStyle}>
                  <span style={cardCategoryStyle}>{post.category}</span>
                  <h3 style={cardTitleStyle}>{post.title}</h3>
                  <p style={cardExcerptStyle}>{post.excerpt}</p>
                  <div style={cardMetaStyle}>
                    <div style={authorInfoStyle}>
                      <div style={authorAvatarStyle}>
                        {post.author.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontWeight: 500 }}>{post.author}</div>
                        <div>{post.date}</div>
                      </div>
                    </div>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <main style={mainContentStyle}>
        <div style={contentWrapper}>
          <div style={sectionHeaderStyle}>
            <h2 style={sectionTitleStyle}>Latest Articles</h2>
            <button style={secondaryButtonStyle}>
              View All Articles →
            </button>
          </div>

          <div style={blogGridStyle}>
            {blogPosts.map((post) => (
              <article key={post.id} style={blogCardStyle}>
                <img 
                  src={post.image} 
                  alt={post.title}
                  style={cardImageStyle}
                />
                <div style={cardContentStyle}>
                  <span style={cardCategoryStyle}>{post.category}</span>
                  <h3 style={cardTitleStyle}>{post.title}</h3>
                  <p style={cardExcerptStyle}>{post.excerpt}</p>
                  <div style={cardMetaStyle}>
                    <div style={authorInfoStyle}>
                      <div style={authorAvatarStyle}>
                        {post.author.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontWeight: 500 }}>{post.author}</div>
                        <div>{post.date}</div>
                      </div>
                    </div>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      
      <section style={newsletterSectionStyle}>
        <div style={newsletterContainerStyle}>
          <h2 style={{ 
            fontSize: '32px', 
            fontWeight: 700, 
            marginBottom: '16px',
            color: darkMode ? '#ffffff' : '#1e293b'
          }}>
            Stay Updated
          </h2>
          <p style={{ 
            color: darkMode ? '#cbd5e1' : '#64748b', 
            marginBottom: '32px',
            fontSize: '18px'
          }}>
            Get the latest articles and resources delivered directly to your inbox.
          </p>
          <div style={{ 
            display: 'flex', 
            gap: '12px',
            maxWidth: '500px',
            margin: '0 auto'
          }}>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                flex: 1,
                padding: '16px 20px',
                fontSize: '16px',
                border: darkMode ? '1px solid #334155' : '1px solid #cbd5e1',
                backgroundColor: darkMode ? '#1e293b' : '#ffffff',
                color: darkMode ? '#e2e8f0' : '#1e293b',
                borderRadius: '8px',
                outline: 'none'
              }}
            />
            <button style={primaryButtonStyle}>
              Subscribe
            </button>
          </div>
        </div>
      </section>

     
      <footer style={footerStyle}>
        <div style={footerContentStyle}>
        
          <div style={footerColumnStyle}>
            <div style={logoStyle}>
             
              <span style={{ color: '#ffffff' }}>BlogSpace</span>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '14px' }}>
              A modern blogging platform for developers, 
              designers, and technology enthusiasts.
            </p>
          </div>

    
          <div style={footerColumnStyle}>
            <h4 style={footerTitleStyle}>Quick Links</h4>
            <a href="#" style={footerLinkStyle}>Home</a>
            <a href="#" style={footerLinkStyle}>Articles</a>
            <a href="#" style={footerLinkStyle}>Categories</a>
            <a href="#" style={footerLinkStyle}>About Us</a>
            <a href="#" style={footerLinkStyle}>Contact</a>
          </div>

         
          <div style={footerColumnStyle}>
            <h4 style={footerTitleStyle}>Categories</h4>
            <a href="#" style={footerLinkStyle}>React</a>
            <a href="#" style={footerLinkStyle}>JavaScript</a>
            <a href="#" style={footerLinkStyle}>CSS</a>
            <a href="#" style={footerLinkStyle}>Design</a>
            <a href="#" style={footerLinkStyle}>Backend</a>
          </div>

        
          <div style={footerColumnStyle}>
            <h4 style={footerTitleStyle}>Connect</h4>
            <a href="#" style={footerLinkStyle}>Twitter</a>
            <a href="#" style={footerLinkStyle}>GitHub</a>
            <a href="#" style={footerLinkStyle}>LinkedIn</a>
            <a href="#" style={footerLinkStyle}>Discord</a>
            <a href="#" style={footerLinkStyle}>Newsletter</a>
          </div>
        </div>

        
        <div style={footerBottomStyle}>
          <div>
            © 2024 BlogSpace. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '24px' }}>
            <a href="#" style={footerLinkStyle}>Privacy Policy</a>
            <a href="#" style={footerLinkStyle}>Terms of Service</a>
            <a href="#" style={footerLinkStyle}>Cookies</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ModernBlogSite;
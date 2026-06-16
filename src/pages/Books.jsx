import React, { useState } from 'react';

const categories = [
  'All',
  'Discourses & Teachings',
  'Life History & Letters',
  'Ritual & Worship',
  'Yoga & Philosophy'
];

const booksData = [
  {
    id: 1,
    titleTelugu: 'బోధానందలహరి',
    titleEnglish: 'Bodhananda Lahari',
    author: 'Sri Sadguru Bodhananda Swamy',
    category: 'Discourses & Teachings',
    scheme: 'scheme-saffron',
    driveLink: 'https://drive.google.com/file/d/1GqjePrGQJzYRpkEjwYBM52_O_R4PYU3O/view?usp=share_link',
    description: 'A divine wave of spiritual teachings and chants by Sri Sadguru Bodhananda Swamy, inspiring devotion and inner peace.',
    longDescription: 'Bodhananda Lahari is a collection of spiritual waves (lahari) of teachings, instructions, and divine guidance directly spoken by Sri Sadguru Bodhananda Swamy. It guides seekers on the foundational principles of self-inquiry, mental discipline, and the pursuit of inner peace.'
  },
  {
    id: 2,
    titleTelugu: 'విజ్ఞానబోధామృతము',
    titleEnglish: 'Vijnana Bodhamrutamu',
    author: 'Sri Sadguru Bodhananda Swamy',
    category: 'Discourses & Teachings',
    scheme: 'scheme-crimson',
    driveLink: 'https://drive.google.com/file/d/1dvfchXmqh_W6DsivWUEaK_1C1Ap5OBqP/view?usp=share_link',
    description: 'The nectar of spiritual wisdom and ultimate truth, explaining the path of knowledge and self-realization.',
    longDescription: 'Vijnana Bodhamrutamu represents the sweet nectar (amrutam) of absolute wisdom (vijnana). The book contains core discourses explaining complex Upanishadic concepts in simpler terms, focusing on how a devotee can achieve liberation through discrimination and spiritual knowledge.'
  },
  {
    id: 3,
    titleTelugu: 'హితోపదేశము',
    titleEnglish: 'Hitopadesamu',
    author: 'Sri Sadguru Bodhananda Swamy',
    category: 'Discourses & Teachings',
    scheme: 'scheme-teal',
    driveLink: 'https://drive.google.com/file/d/15woIeNlUPPD3rcnXoUGJPzthHFVR9OCV/view?usp=sharing',
    description: 'Beneficial and moral guidance for spiritual seekers to lead a righteous life in alignment with dharma.',
    longDescription: 'Hitopadesamu provides practical, moral, and spiritual advice (upadesa) for day-to-day living. It explains how to build a clean character, handle life challenges, and cultivate devotion to God as the foundation for higher spiritual practices.'
  },
  {
    id: 4,
    titleTelugu: 'ధర్మోపదేశము',
    titleEnglish: 'Dharmopadesamu',
    author: 'Sri Sadguru Bodhananda Swamy',
    category: 'Discourses & Teachings',
    scheme: 'scheme-royal',
    driveLink: 'https://drive.google.com/file/d/1_RzoB7CigHDTEBdMPRDFuSQyv4GGhDMl/view?usp=sharing',
    description: 'Sacred teachings on the principles of Dharma, duty, and spiritual conduct for a balanced life.',
    longDescription: 'Dharmopadesamu outlines the deep philosophy of Dharma (righteousness). The book guides seekers on performing their actions selflessly (Karma Yoga), recognizing one’s duties in society, and staying steadfast on the path of truth.'
  },
  {
    id: 5,
    titleTelugu: 'ఆధ్యాత్మిక తత్త్వ సుబోధిని',
    titleEnglish: 'Adhyatmika Tattva Subodhini',
    author: 'Sri Sadguru Bodhananda Swamy',
    category: 'Yoga & Philosophy',
    scheme: 'scheme-emerald',
    driveLink: 'https://drive.google.com/file/d/1o4DFQcCdqXmW1Yw_gA4RKazh0SGCcNsD/view?usp=sharing',
    description: 'A clarifying exposition on spiritual philosophy and the true nature of the self (Atman).',
    longDescription: 'Adhyatmika Tattva Subodhini translates to the simple illuminator (subodhini) of spiritual truth (tattva). It addresses fundamental questions about the nature of existence, the relationship between Jiva (individual soul) and Brahman (supreme soul), and self-realization.'
  },
  {
    id: 6,
    titleTelugu: 'బోధానంద తత్వములు',
    titleEnglish: 'Bodhananda Tatvamulu',
    author: 'Sri Sadguru Bodhananda Swamy',
    category: 'Yoga & Philosophy',
    scheme: 'scheme-saffron',
    driveLink: 'https://drive.google.com/file/d/1epaCO2JZpzcTqJorRKsqDwP5wvhWsmDj/view?usp=sharing',
    description: 'Philosophical principles and core tenets of Sri Sadguru Bodhananda Swamy’s spiritual path.',
    longDescription: 'This volume summarizes the key spiritual and philosophical principles (tatvamulu) taught by Sri Bodhananda Swamy. It offers deep insights into meditation, bhakti, and the destruction of the ego.'
  },
  {
    id: 7,
    titleTelugu: 'కర్మదేవతా ప్రభావము',
    titleEnglish: 'Karmadevatha Prabhavamu',
    author: 'Sri Sadguru Bodhananda Swamy',
    category: 'Yoga & Philosophy',
    scheme: 'scheme-crimson',
    driveLink: 'https://drive.google.com/file/d/1XoiF159rmjAJ0rY4K4jH6MgxVwY0whLj/view?usp=sharing',
    description: 'A deep inquiry into the laws of karma, divine forces, and their influence on human life.',
    longDescription: 'Karmadevatha Prabhavamu is a specialized treatise detailing the science of action (Karma) and the cosmic principles governing it. It explains how actions shape human destiny and how one can perform action without attachment to transcend the cycle of rebirth.'
  },
  {
    id: 8,
    titleTelugu: 'మేలుకొలుపు',
    titleEnglish: 'Melukolupu',
    author: 'Sri Sadguru Bodhananda Swamy',
    category: 'Discourses & Teachings',
    scheme: 'scheme-teal',
    driveLink: 'https://drive.google.com/file/d/11oSHtPxlD_AzwZzEEPqmtVAYStP7b_OK/view?usp=sharing',
    description: 'A spiritual awakening call to humanity, encouraging seekers to rise above illusion and realize truth.',
    longDescription: 'Melukolupu (The Awakening Call) is a collection of inspiring discourses designed to awaken the sleeping human consciousness from the slumber of ignorance (moha). It urges seekers to identify the temporal nature of the material world and pursue eternal truth.'
  },
  {
    id: 9,
    titleTelugu: 'బోధానంద లేఖావళి',
    titleEnglish: 'Bodhananda Lekhavali',
    author: 'Sri Sadguru Bodhananda Swamy',
    category: 'Life History & Letters',
    scheme: 'scheme-royal',
    driveLink: 'https://drive.google.com/file/d/1njQd-fQcVYErj1MIswKGNEsOxS8UGNB6/view?usp=sharing',
    description: 'A collection of sacred letters and correspondences detailing practical spiritual advice and wisdom.',
    longDescription: 'Lekhavali consists of the spiritual correspondences and letter exchanges between Sri Sadguru Bodhananda Swamy and his disciples. These letters offer personalized advice on overcoming doubts, dealing with domestic duties, and maintaining concentration during meditation.'
  },
  {
    id: 10,
    titleTelugu: 'పరమార్ధసార సంగ్రహము',
    titleEnglish: 'Paramarthasara Sangrahamu',
    author: 'Sri Sadguru Bodhananda Swamy',
    category: 'Yoga & Philosophy',
    scheme: 'scheme-emerald',
    driveLink: 'https://drive.google.com/file/d/1pkqEDxbe29Vr3ll0HFfiwJPQagUQlKmJ/view?usp=sharing',
    description: 'A concise summary of the ultimate spiritual truth, presenting the core essence of the Upanishads.',
    longDescription: 'Paramarthasara Sangrahamu translates to "The Essence of the Ultimate Truth." It is a highly condensed digest of Vedanta and Upanishadic philosophy, ideal for advanced students looking to consolidate their understanding of the absolute reality.'
  },
  {
    id: 11,
    titleTelugu: 'తారక రత్నామృతము',
    titleEnglish: 'Taraka Ratnamrutamu',
    author: 'Sri Sadguru Bodhananda Swamy',
    category: 'Yoga & Philosophy',
    scheme: 'scheme-saffron',
    driveLink: 'https://drive.google.com/file/d/17Bqv1PRhLKu5OURBn5t8fn61cVawWU-G/view?usp=drive_link',
    description: 'The nectar of Taraka Yoga, focusing on devotion, mantra sadhana, and liberation.',
    longDescription: 'Taraka Ratnamrutamu expounds the sacred details of Taraka Mantra and its practice. It focuses on the power of the divine name, mantra repetition (Japa), and devotion as the quickest path to self-purification and ultimate liberation.'
  },
  {
    id: 12,
    titleTelugu: 'దైవయోగ ప్రశంస',
    titleEnglish: 'Daivayoga Prashamsa',
    author: 'Sri Sadguru Bodhananda Swamy',
    category: 'Yoga & Philosophy',
    scheme: 'scheme-crimson',
    driveLink: 'https://drive.google.com/file/d/1R_dEn_9v2xh0_QPCdJnipWhpGnz-P_mi/view?usp=drive_link',
    description: 'Praise and explanation of Divine Union (Daiva Yoga) and its supreme role in a seeker\'s journey.',
    longDescription: 'Daivayoga Prashamsa highlights the significance of Divine Yoga, which is the natural communion of the human soul with the Divine. It outlines how pure devotion, surrender, and guru\'s grace combine to grant spontaneous realization.'
  },
  {
    id: 13,
    titleTelugu: 'సద్గురు పూజార్చన',
    titleEnglish: 'Sadguru Pujarchana',
    author: 'Sri Sadguru Bodhananda Swamy Charitable Trust',
    category: 'Ritual & Worship',
    scheme: 'scheme-teal',
    driveLink: 'https://drive.google.com/file/d/15_VhO6KvyOlSsBFDcUfJqxofLpGXmdV8/view?usp=drive_link',
    description: 'A manual detailing the sacred rituals, prayers, and procedures for worshipping the Sadguru.',
    longDescription: 'Sadguru Pujarchana is a complete ritual manual detailing the prayers, slokas, and traditional procedures for performing Puja and Archana to the Guru. It guides devotees in the devotional practices that build Guru-Bhakti.'
  },
  {
    id: 14,
    titleTelugu: 'సద్గురు బోధానంద జీవిత చరిత్ర',
    titleEnglish: 'Sadguru Bodhananda Jeevitha Charitra',
    author: 'Sri Sadguru Bodhananda Swamy Charitable Trust',
    category: 'Life History & Letters',
    scheme: 'scheme-royal',
    driveLink: 'https://drive.google.com/file/d/1pA2WF-Y16S_0_y0Oz51RaLYuSInWSlpP/view?usp=drive_link',
    description: 'The sacred biography and life history of Sri Sri Sri Sadguru Bodhananda Swamy.',
    longDescription: 'This book captures the life, divine plays (leelas), austerities (tapas), and the spiritual legacy of Sri Sri Sri Sadguru Bodhananda Swamy, providing inspiration to all devotees and readers by documenting his absolute dedication to service and spiritual guidance.'
  },
  {
    id: 15,
    titleTelugu: 'ధర్మార్ధ ప్రకాశిక',
    titleEnglish: 'Dharmartha Prakashika',
    author: 'Sri Sadguru Bodhananda Swamy',
    category: 'Yoga & Philosophy',
    scheme: 'scheme-emerald',
    driveLink: 'https://drive.google.com/file/d/1dPLoQ4f50_QUn4mVURfQBnrv_APA4a7r/view?usp=drive_link',
    description: 'Illuminating discussions on the integration of wealth (Artha) and righteousness (Dharma) in life.',
    longDescription: 'Dharmartha Prakashika shines light (prakashika) on balancing the pursuit of material goals (Artha) with righteous principles (Dharma). It is a vital text for householder disciples, guiding them on how to manage livelihood while maintaining purity.'
  },
  {
    id: 16,
    titleTelugu: 'శుష్కబ్రాహ్మణ తమో భాస్కరము',
    titleEnglish: 'Shushka Brahmana Tamo Bhaskaramu',
    author: 'Sri Sadguru Bodhananda Swamy',
    category: 'Yoga & Philosophy',
    scheme: 'scheme-saffron',
    driveLink: 'https://drive.google.com/file/d/10smzroNvQNCJgEiSosBNyhHiQmFcAhHj/view?usp=drive_link',
    description: 'A philosophical discourse dispelling ignorance and clarifying true spiritual knowledge.',
    longDescription: 'This work acts as a brilliant sun (bhaskara) that dispels the darkness (tamas) of formalist or superficial religious practices (shushka). It emphasizes inner transformation, direct realization, and true understanding of the self over external rituals.'
  },
  {
    id: 17,
    titleTelugu: 'సుజ్ఞాన ధర్మ బోధిని',
    titleEnglish: 'Sujnana Dharma Bodhini',
    author: 'Sri Sadguru Bodhananda Swamy',
    category: 'Discourses & Teachings',
    scheme: 'scheme-crimson',
    driveLink: 'https://drive.google.com/file/d/1BeJDYUtBMliKX20-kGyJygHHOyIjR9sN/view?usp=drive_link',
    description: 'Teachings that nurture pure wisdom (Sujnana) and righteous conduct for spiritual growth.',
    longDescription: 'Sujnana Dharma Bodhini is an instructional text that explains pure knowledge (sujnana) and its relationship to spiritual dharma. It is filled with practical instructions on refining the intellect and establishing daily meditation practices.'
  },
  {
    id: 18,
    titleTelugu: 'సద్విచార జ్ఞాన దీపిక',
    titleEnglish: 'Sadvichara Jnana Deepika',
    author: 'Sri Sadguru Bodhananda Swamy',
    category: 'Yoga & Philosophy',
    scheme: 'scheme-teal',
    driveLink: 'https://drive.google.com/file/d/1G0D2z5rC0BNCJ7zfLVX-SPZSCSkZaymK/view?usp=drive_link',
    description: 'The lamp of inquiry and wisdom, guiding seekers to analyze truth through introspection.',
    longDescription: 'Sadvichara Jnana Deepika acts as a lamp (deepika) illuminating the path of right inquiry (sadvichara). It shows seekers how to systematically investigate their thoughts and consciousness to arrive at the truth of non-duality (Advaita).'
  },
  {
    id: 19,
    titleTelugu: 'మిధ్యా సత్య పరిష్కార బోధామృతం',
    titleEnglish: 'Mithya Satya Parishkara Bodhamrutam',
    author: 'Sri Sadguru Bodhananda Swamy',
    category: 'Yoga & Philosophy',
    scheme: 'scheme-royal',
    driveLink: 'https://drive.google.com/file/d/1kb0UOaszLxQDs51vbi_m_9vHc-VoRqdR/view?usp=drive_link',
    description: 'Resolving the debate between the illusory world (Mithya) and the Ultimate Truth (Satya).',
    longDescription: 'This advanced treatise resolves (parishkara) the philosophical dialectic between the relative illusion (Mithya) and the absolute truth (Satya). It provides highly technical philosophical reasoning to establish the reality of Brahman and the non-existence of dualism.'
  },
  {
    id: 20,
    titleTelugu: 'గురుభక్తి',
    titleEnglish: 'Gurubhakti',
    author: 'Sri Sadguru Bodhananda Swamy',
    category: 'Yoga & Philosophy',
    scheme: 'scheme-emerald',
    driveLink: 'https://drive.google.com/file/d/1CFbgaXymLsqTtBk42ulUCg9vTY0xLjQK/view?usp=drive_link',
    description: 'A beautiful treatise on the importance of devotion, surrender, and service to the spiritual master (Guru).',
    longDescription: 'Gurubhakti details the central role of devotion to the spiritual master. It describes the qualities of a true disciple, the meaning of absolute surrender, and how serving the guru washes away all past karmic impressions, bringing instantaneous enlightenment.'
  }
];

const BookCover = ({ titleTelugu, titleEnglish, scheme }) => {
  return (
    <div className={`book-cover-container ${scheme}`}>
      <div className="book-spine"></div>
      <div className="book-cover-content">
        <div className="book-cover-border">
          <div className="book-cover-header">
            <span className="book-om">🕉</span>
          </div>
          <h3 className="book-cover-title-telugu">{titleTelugu}</h3>
          <h4 className="book-cover-title-english">{titleEnglish}</h4>
          <div className="book-cover-footer">
            <span className="book-cover-trust">BODHANANDA TRUST</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Books = () => {
  const [selectedBook, setSelectedBook] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter books based on search query and category
  const filteredBooks = booksData.filter((book) => {
    const matchesCategory = activeCategory === 'All' || book.category === activeCategory;
    const matchesSearch =
      book.titleTelugu.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.titleEnglish.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Helper to format Google Drive links for embedding
  const getEmbedUrl = (url) => {
    return url
      .replace('/view', '/preview')
      .replace('?usp=sharing', '')
      .replace('?usp=drive_link', '')
      .replace('?usp=share_link', '');
  };

  return (
    <div className="page-enter">
      <section className="page-hero page-hero-books">
        <div className="page-hero-overlay"></div>
        <div className="container">
          <h1 className="animate-fade-in">📚 Spiritual Books & Publications</h1>
          <p className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Explore the Sacred Teachings and Divine Wisdom of Sri Sadguru Bodhananda Swamy
          </p>
        </div>
      </section>

      <section className="section bg-warm-library">
        <div className="container">
          {selectedBook ? (
            /* ===== Detailed Book View ===== */
            <div className="book-details-container animate-fade-in">
              <button className="book-back-btn" onClick={() => setSelectedBook(null)}>
                ← Back to Library
              </button>
              
              <div className="book-details-layout">
                <div className="book-details-left">
                  <div className="book-details-cover-sticky">
                    <BookCover
                      titleTelugu={selectedBook.titleTelugu}
                      titleEnglish={selectedBook.titleEnglish}
                      scheme={selectedBook.scheme}
                    />
                    <div className="book-details-actions">
                      <a
                        href={selectedBook.driveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-block"
                      >
                        📖 Open Full PDF (New Tab)
                      </a>
                    </div>
                  </div>
                </div>

                <div className="book-details-right">
                  <span className="book-details-category">{selectedBook.category}</span>
                  <h2>{selectedBook.titleTelugu}</h2>
                  <h3 className="english-title">{selectedBook.titleEnglish}</h3>
                  
                  <div className="book-meta-list">
                    <div className="book-meta-item">
                      <strong>Author:</strong> {selectedBook.author}
                    </div>
                    <div className="book-meta-item">
                      <strong>Publisher:</strong> Sri Sadguru Bodhananda Swamy Charitable Trust
                    </div>
                    <div className="book-meta-item">
                      <strong>Language:</strong> Telugu (తెలుగు)
                    </div>
                    <div className="book-meta-item">
                      <strong>Format:</strong> Digital PDF / e-Book
                    </div>
                  </div>

                  <div className="book-description-section">
                    <h4>About the Publication</h4>
                    <p>{selectedBook.longDescription}</p>
                  </div>

                  {/* Google Drive PDF Preview Frame */}
                  <div className="book-preview-section">
                    <h4>Online PDF Preview</h4>
                    <div className="preview-iframe-wrapper">
                      <iframe
                        src={getEmbedUrl(selectedBook.driveLink)}
                        width="100%"
                        height="500px"
                        allow="autoplay"
                        title={selectedBook.titleEnglish}
                        className="preview-iframe"
                      ></iframe>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* ===== Grid Library View ===== */
            <>
              <div className="library-header-text">
                <div className="om-decoration">🕉</div>
                <h2 className="section-title">Spiritual Library</h2>
                <div className="section-divider"></div>
                <p className="section-subtitle" style={{ marginBottom: '2.5rem' }}>Digital Archives of Spiritual Wisdom</p>
              </div>

              {/* Controls: Search and Categories */}
              <div className="library-controls">
                <div className="search-bar-wrapper">
                  <span className="search-icon">🔍</span>
                  <input
                    type="text"
                    placeholder="Search books by title, author, or keyword..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="library-search-input"
                  />
                  {searchQuery && (
                    <button className="search-clear-btn" onClick={() => setSearchQuery('')}>
                      ✕
                    </button>
                  )}
                </div>

                <div className="library-filters">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                      onClick={() => setActiveCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid or Empty Results */}
              {filteredBooks.length === 0 ? (
                <div className="no-results animate-fade-in">
                  <div className="no-results-icon">📖</div>
                  <h3>No Books Found</h3>
                  <p>We couldn't find any publications matching your filters.</p>
                  <button
                    className="btn btn-secondary mt-4"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('All');
                    }}
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="books-grid">
                  {filteredBooks.map((book) => (
                    <div key={book.id} className="book-card animate-fade-in" onClick={() => setSelectedBook(book)}>
                      <div className="book-card-cover-wrapper">
                        <BookCover
                          titleTelugu={book.titleTelugu}
                          titleEnglish={book.titleEnglish}
                          scheme={book.scheme}
                        />
                        <div className="book-card-hover-overlay">
                          <span>Read Online / View Details →</span>
                        </div>
                      </div>
                      <div className="book-card-info">
                        <span className="book-card-category">{book.category}</span>
                        <h3>{book.titleTelugu}</h3>
                        <h4>{book.titleEnglish}</h4>
                        <p>{book.description}</p>
                        <div className="book-card-footer">
                          <button
                            className="btn-read-more"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedBook(book);
                            }}
                          >
                            Read More
                          </button>
                          <a
                            href={book.driveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-download"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Download PDF
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Books;

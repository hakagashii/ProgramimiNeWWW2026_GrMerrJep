import { Link, useParams } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import EmptyState from '../../components/EmptyState/EmptyState';
import ContactForm from './ContactForm';
import { INFO_PAGES } from '../../data/infoPages';
import './InfoPage.css';

// Faqet informuese të footer-it (/info/si-funksionon, /info/kontakti, ...).
// Një komponent i vetëm shfaq të gjitha faqet: përmbajtja merret nga data/infoPages.js sipas slug-ut.
function InfoPage() {
  const { slug } = useParams();
  const page = INFO_PAGES[slug];

  return (
    <>
      <Header />
      {page && <Breadcrumb items={[{ label: 'Kryefaqja', to: '/' }, { label: page.title }]} />}

      <main className="info-page container">
        {page ? (
          <article className="info-page__article">
            <h1>{page.title}</h1>
            <p className="info-page__intro">{page.intro}</p>

            <div className="info-page__sections">
              {page.sections.map((section) => (
                <section key={section.heading} className="card info-page__section">
                  <h2>{section.heading}</h2>
                  <p>{section.text}</p>
                </section>
              ))}
            </div>

            {slug === 'kontakti' && <ContactForm />}
          </article>
        ) : (
          <EmptyState title="Faqja nuk u gjet">
            <Link to="/" className="btn btn--primary">
              Kthehu në kryefaqe
            </Link>
          </EmptyState>
        )}
      </main>
      <Footer />
    </>
  );
}

export default InfoPage;

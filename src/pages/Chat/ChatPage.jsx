import { useContext, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { MarketContext } from '../../context/MarketContext';
import Logo from '../../components/Logo/Logo';
import Avatar from '../../components/Avatar/Avatar';
import Icon from '../../components/Icon/Icon';
import Loader from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';
import { getAutoReply, QUICK_MESSAGES } from './autoReplies';
import { formatPrice, formatTime } from '../../utils/format';
import './ChatPage.css';

const REPLY_DELAY = 1800; // sa milisekonda "shkruan" shitësi para se të përgjigjet

function ChatPage() {
  const { listingId } = useParams();
  const { user } = useContext(AuthContext);
  const { getListing, getSeller, conversations, sendMessage, loading } = useContext(MarketContext);

  const [text, setText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesRef = useRef(null); // kutia e mesazheve (për ta zbritur poshtë)
  const replyTimerRef = useRef(null); // id-ja e setTimeout, që ta anulojmë kur largohemi nga faqja

  const listing = getListing(listingId);
  const messages = conversations[listingId] || [];

  // Pas çdo mesazhi të ri, kutia lëviz poshtë te mesazhi i fundit
  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages.length, isTyping]);

  // Cleanup: kur komponenti largohet, ndalojmë përgjigjen automatike që pret
  useEffect(() => {
    return () => clearTimeout(replyTimerRef.current);
  }, []);

  function send(messageText) {
    const trimmed = messageText.trim();
    if (trimmed === '') return;

    sendMessage(listingId, trimmed, 'me');
    setText('');

    // Simulojmë përgjigjen e shitësit pas pak sekondash
    setIsTyping(true);
    clearTimeout(replyTimerRef.current);
    replyTimerRef.current = setTimeout(() => {
      sendMessage(listingId, getAutoReply(trimmed, listing), 'seller');
      setIsTyping(false);
    }, REPLY_DELAY);
  }

  function handleSubmit(event) {
    event.preventDefault(); // formulari të mos e rifreskojë faqen
    send(text);
  }

  function renderContent() {
    if (loading) return <Loader />;

    if (!listing) {
      return (
        <EmptyState title="Biseda nuk u gjet" text="Njoftimi mund të jetë fshirë.">
          <Link to="/llogaria?tab=mesazhet" className="btn btn--primary">
            Shiko bisedat
          </Link>
        </EmptyState>
      );
    }

    if (listing.ownerEmail === user.email) {
      return (
        <EmptyState icon="message" title="Ky është njoftimi juaj" text="Blerësit e interesuar do t'ju kontaktojnë në telefonin që keni vendosur.">
          <Link to={`/njoftim/${listing.id}`} className="btn btn--primary">
            Kthehu te njoftimi
          </Link>
        </EmptyState>
      );
    }

    const seller = getSeller(listing);

    return (
      <>
        <div className="chat-header card">
          <Avatar name={seller.name} src={seller.avatar} size={44} online />
          <div className="chat-header__person">
            <p className="chat-header__name">{seller.name}</p>
            <p className="chat-header__status">{isTyping ? 'Duke shkruar...' : 'Online tani'}</p>
          </div>
          <Link to={`/njoftim/${listing.id}`} className="chat-header__listing">
            <img src={listing.images[0]} alt="" />
            <span>
              <span className="chat-header__title">{listing.title}</span>
              <strong>{formatPrice(listing.price)}</strong>
            </span>
          </Link>
        </div>

        <div className="chat-messages card" ref={messagesRef}>
          {messages.length === 0 && (
            <div className="chat-messages__empty">
              <p>Filloni bisedën me {seller.name.split(' ')[0]}:</p>
              <div className="chat-messages__suggestions">
                {QUICK_MESSAGES.map((quickMessage) => (
                  <button type="button" key={quickMessage} className="pill" onClick={() => send(quickMessage)}>
                    {quickMessage}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message) => (
            <div key={message.id} className={`chat-bubble chat-bubble--${message.sender === 'me' ? 'me' : 'other'}`} title={formatTime(message.time)}>
              {message.text}
            </div>
          ))}

          {isTyping && (
            <div className="chat-bubble chat-bubble--other chat-bubble--typing" aria-label="Shitësi po shkruan">
              <span />
              <span />
              <span />
            </div>
          )}
        </div>

        <form className="chat-input" onSubmit={handleSubmit}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Shkruaj mesazh..."
            aria-label="Mesazhi"
            maxLength={500}
            autoFocus
          />
          <button type="submit" className="chat-input__send" disabled={text.trim() === ''} aria-label="Dërgo">
            <Icon name="play" size={22} filled />
          </button>
        </form>
      </>
    );
  }

  return (
    <div className="chat-page">
      <header className="chat-page__header">
        <div className="chat-page__header-inner">
          <Logo />
          <Link to="/llogaria?tab=mesazhet" className="chat-page__back">
            <Icon name="arrowLeft" size={18} /> Biseda
          </Link>
        </div>
      </header>

      <main className="chat-page__main">{renderContent()}</main>
    </div>
  );
}

export default ChatPage;

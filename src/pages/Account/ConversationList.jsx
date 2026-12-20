import { Link } from 'react-router-dom';
import Avatar from '../../components/Avatar/Avatar';
import EmptyState from '../../components/EmptyState/EmptyState';
import { timeAgo } from '../../utils/format';

// Skeda "Mesazhet": një rresht për çdo bisedë, me mesazhin e fundit
// conversations: [{ listing, seller, lastMessage }]
function ConversationList({ conversations }) {
  if (conversations.length === 0) {
    return (
      <EmptyState icon="message" title="Nuk keni biseda" text="Shtypni “Dërgo Mesazh” te një njoftim për t'i shkruar shitësit.">
        <Link to="/kerko" className="btn btn--primary">
          Shfleto njoftimet
        </Link>
      </EmptyState>
    );
  }

  return (
    <ul className="card conversation-list">
      {conversations.map(({ listing, seller, lastMessage }) => (
        <li key={listing.id}>
          <Link to={`/biseda/${listing.id}`} className="conversation">
            <Avatar name={seller.name} src={seller.avatar} size={48} />
            <div className="conversation__body">
              <p className="conversation__top">
                <strong>{seller.name}</strong>
                <span>{timeAgo(lastMessage.time)}</span>
              </p>
              <p className="conversation__listing">{listing.title}</p>
              <p className="conversation__message">
                {lastMessage.sender === 'me' && 'Ju: '}
                {lastMessage.text}
              </p>
            </div>
            <img src={listing.images[0]} alt="" className="conversation__image" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default ConversationList;

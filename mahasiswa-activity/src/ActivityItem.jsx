
function ActivityItem({ item, onDelete }) {
  return (
    <li style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      marginBottom: '10px',
      padding: '8px',
      borderBottom: '1px solid #ddd'
    }}>
      <span>{item.text}</span>
     
      <button 
        onClick={() => onDelete(item.id)} 
        style={{ color: 'red', cursor: 'pointer' }}
      >
        Hapus
      </button>
    </li>
  );
}

export default ActivityItem;
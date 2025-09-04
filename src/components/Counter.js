import React, { useState } from 'react';
import myImage from '../images/wb.webp';

function ProductCounterCard() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => {
    if (count > 0) setCount(count - 1);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.contentRow}>
          {/* Image and Counter */}
          <div style={styles.imageSection}>

            <img src={myImage} alt="product" style={styles.image} />

            <div style={styles.counterSection}>
              <button onClick={decrement} style={styles.button}>−</button>
              <input type="number" value={count} readOnly style={styles.input} />
              <button onClick={increment} style={styles.button}>+</button>
            </div>
            
            <p style={styles.countText}>Items: {count}</p>
          </div>

          {/* Title and Description */}
          <div style={styles.textSection}>
            <h4 style={styles.title}>Water Bottle</h4>
            <p style={styles.description}>
              Stay hydrated and reduce plastic waste with this sleek reusable bottle. It’s a smart and sustainable habit for every day.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#e4c0da',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '20px',
    maxWidth: '900px',
    width: '100%',
  },
  contentRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: '30px',
  },
  
  image: {
    width: '200px',
    height: 'auto',
    borderRadius: '10px',
  },
  counterSection: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    marginTop: '10px',
  },
  button: {
    padding: '6px 12px',
    fontSize: '10px',
    borderRadius: '6px',
    backgroundColor: '#007bff'
  },
  input: {
    width: '30px',
    textAlign: 'center',
    fontSize: '15px'
  }
  
};

export default ProductCounterCard;

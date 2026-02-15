import { Component } from 'react'
import styles from './Product.module.css'
import { FaHeart, FaRegHeart } from 'react-icons/fa';

class Product extends Component {
    constructor(props) {
        super();
    }

    render() {
        const { id, img, title, price, description, liked, likedHandler } = this.props;
        return (
            <div className={styles.Product}>
                <div className={styles.productInfo}>
                    <img src={img} alt="food" className={styles.productImage} />
                    <h2 className={styles.productTitle} >{title}</h2>
                    <span className={styles.productPrice} >{price}$</span>
                </div>

                <div className={styles.productDescription}>
                    <p>{description}</p>
                    {liked ? <FaHeart size={20} color={'red'} onClick={() => { likedHandler(id) }} />
                        : <FaRegHeart size={20} color={'gray'} onClick={() => { likedHandler(id) }} />}
                </div>
            </div>
        )
    }
}

export default Product
import React, { Component } from 'react'
import styles from './Menu.module.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleDown } from '@fortawesome/free-solid-svg-icons';
import Product from '../Product/Product';
import img1 from '../../assets/images/1.jpg'
import img2 from '../../assets/images/2.jpg'
import img3 from '../../assets/images/3.jpg'
import img4 from '../../assets/images/4.jpg'


class Menu extends Component {
    constructor(props) {
        super(props);
        this.state = {
            flag: false,
            products: [
                { id: 1, img: img1, title: "Product_1", price: 230, description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptas, dolorum sed perferendis repellendus temporibus esse!", liked: false },
                { id: 2, img: img2, title: "Product_2", price: 410, description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Corporis!", liked: false },
                { id: 3, img: img3, title: "Product_3", price: 32, description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Vero, natus!", liked: false },
                { id: 4, img: img4, title: "Product_4", price: 75, description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iste aut illo assumenda distinctio ipsam doloribus exercitationem.", liked: false }]

        }
    }

    menuHandler = () => {
        this.setState(prevState => ({
            flag: !(prevState.flag),
        }))
    }

    likedHandler = (id) => {
        const newProducts = this.state.products.map((product) => (product.id === id) ? { ...product, liked: !product.liked } : product);
        this.setState({ products: newProducts })
    }

    render() {
        const { flag } = this.state;


        return (
            <div className={styles.Menu}>
                <div className={`${styles.header} ${!flag ? styles.inactiveHeader : styles.activeHeader}`}>
                    <h3>Digital products</h3>
                    <FontAwesomeIcon icon={faAngleDown} className={!flag ? styles.arrowDown : styles.arrowUp} onClick={() => this.menuHandler(this.state)} />

                </div>
                

                <div className={`${styles.menuContent} ${!flag ? styles.hideMenu : styles.showMenu}`}>
                    {this.state.products.map((product) =>
                        <Product
                            key={product.id}
                            id={product.id}
                            img={product.img}
                            title={product.title} price={product.price}
                            description={product.description} liked={product.liked}
                            likedHandler={this.likedHandler}
                        />

                    )}
                </div>

            </div>

        )
    }
}

export default Menu;
import Product from '../components/Product'

const Home = () => {


    const product = [
        {
            name:'apple',
            price:'200k',
            description:'best apple',
        },
        {
            name:'xiaomi',
            price:'200k',
            description:'best xiaomi',
        },
        {
            name:'samsung',
            price:'200k',
            description:'best samsung',
        },
        {
            name:'Vivo',
            price:'200k',
            description:'best Vivo',
        },
    ]


    return (
        <>
            <Product data={product} />
        </>
    )
}

export default Home
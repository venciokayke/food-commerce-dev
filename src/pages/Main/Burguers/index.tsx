import { Head } from "../../../components/Head/intex"
import { Snacks } from "../../../components/Snacks"
import { SnackTitle } from "../../../components/SnackTitle"
import Fiat147Img from "../../../assets/fiatburger.jpg"
import GalaxieImg from "../../../assets/galaxieburger.jpg"

export default function Burguers() {
    const data = [
        {
            id: 1,
            snack: 'burguer',
            name: 'Fiat 147',
            description: 'O Fiat 147 é um clássico, suculento hambúrguer grelhado, queijo, alface, tomate e maionese especial no pão artesanal. Simples, equilibrado e delicioso.',
            price: 16.90,
            image: Fiat147Img
        },
        {
            id: 2,
            snack: 'burguer',
            name: 'Ford Galaxie',
            description: 'O Ford Galaxie é um hambúrguer generoso com 2 carnes suculenta, queijo, bacon, alface, tomate e maionese especial, tudo isso em um pão macio. Uma explosão de sabores!',
            price: 29.90,
            image: GalaxieImg
        }
    ]



    return (
        <>
            <Head title="Hambúrgueres" description="Nossos melhores sandubas" />
            <SnackTitle> Hambúrgueres </SnackTitle>
            <Snacks snacks={data}></Snacks>
        </>
    )
}
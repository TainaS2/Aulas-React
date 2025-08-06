import { useState } from 'react'
import styles from './styles.module.css'


export default function Botao(){
    const [buttonText, setbuttonText] = useState('ADICIONAR AO CARRINHO')

    function handleClick(e:object){
        alert('Adicionado ao carrinho!')
        setbuttonText('NO CARRINHO')
        console.log(e)
    }
    return(
        <button 
            className={styles.button}
            onClick={handleClick}
            >
                {buttonText}
        </button>
    )
}
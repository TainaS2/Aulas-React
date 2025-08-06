
import { useState } from 'react'
import styles from './styles.module.css'
import Input from '../input'


interface AlbumCardProps{
    couver:string,
    title:string,
    ano:string,
    autor:string,
    genero:string,
    desc:string
}

export default function Card(props: AlbumCardProps){
    const [title, setTitle] =useState('')
    return(
        <div className={styles.container}>
            <div>
                <img src={props.couver}></img>
            </div>
            <div className={styles.info}>
                <div>
                    <h2>{props.title} {props.ano}</h2>
                    <h3>Autor: {props.autor}</h3>
                    <h3>Gênero:{props.genero}</h3>
                </div>
                <p>{props.desc}</p>
                
                <Input setTitle={setTitle} title={title}></Input>
                <button onClick={()=> setTitle('Thiller')}>
                    Thiller
                </button>
            </div>
        </div>
    )

}
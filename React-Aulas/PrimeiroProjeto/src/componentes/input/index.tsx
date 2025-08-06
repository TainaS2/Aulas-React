import styles from './styles.module.css'

interface InputProps{
    title:string,
    setTitle:(title:string)=>void
}

export default function input(props:InputProps){
    return (
        <input
        className={styles.input}
        type='text'
        placeholder='Nome do album'
        value={props.title}
        onChange={(e)=>props.setTitle(e.target.value)}
        ></input>
    )
}
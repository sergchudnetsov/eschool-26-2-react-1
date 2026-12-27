import { useState } from 'react'
import Greeting from './Greeting'
import NameChangeButton from './NameChangeButton'
const names = ['Саша', 'Лена', 'Миша', 'Аня', 'Сергей']
function pick(list) { return list[Math.floor(Math.random() * list.length)] }

export default function Container() {
  const [name, setName] = useState(() => pick(names))
  const [changed, setChanged] = useState(false)
  function changeName() {
    setName(pick(names.filter(item => item !== name)))
    setChanged(true)
  }
  return <section className="greeting"><Greeting name={name} changed={changed} />
    <NameChangeButton onNameChange={changeName} /></section>
}

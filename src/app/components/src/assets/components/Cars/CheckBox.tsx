import './Checkbox.css'

function CheckBox({text}: {text: string}) {
  return (
    <div className='checkbox'>
        <input type="checkbox" className='checkbox__input' name={text} id="checkbox__text" />
        <span className="checkbox__text" id="checkbox__text">{text}</span>
    </div>
  )
}

export default CheckBox
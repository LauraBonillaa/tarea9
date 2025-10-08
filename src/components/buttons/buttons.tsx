import type { TaskButtonProps } from "../../types/buttonsTypes"

const Buttons = ({id,buttonName}: TaskButtonProps) => { 

  return (
    <div>
      <button id={id}>{buttonName}</button>
    
    </div>
  )


}

export default Buttons
import { ChevronDown } from "lucide-react";
import type { DropdownData } from "../types";
import { useContext } from "react";
import { SwitchContext, type SwitchContextItemType } from "../contexts/SwitchContext";

interface DropdownProps {
    data: DropdownData;
}

interface ButtonDropdownProps extends DropdownProps{
    switchContext: SwitchContextItemType;
    setCurrentContext: React.Dispatch<React.SetStateAction<string>>;
}

function ButtonDropdown({data, switchContext, setCurrentContext}: ButtonDropdownProps) {
    const {title, content, variant} = data;
    const variantClass = variant === 'primary' ? 'bg-black text-white' : 'bg-white text-black';

    function handleButtonClick(content: {title: string, context: string, num: number}){
        const currentSwitchContext = switchContext[content.context];
        console.log(currentSwitchContext)
        const [_, setCurrentNum] = currentSwitchContext;
        setCurrentNum(content.num);
        setCurrentContext(content.context);
    }

    return (
        <div className='relative group'>
            <button className={`flex items-center rounded-full shadow-sm border ${variantClass}`}><span className='border-r px-4 py-2'>{title}</span><span className='p-2'><ChevronDown /></span></button>
            <div className='absolute top-full right-0 bg-white dark:bg-black w-36 group-hover:block hidden p-3 rounded-lg'>
                <ul>
                    {content.map((cont, idx) => (<li key={idx} className='py-2 hover:bg-white/50 text-black dark:text-white rounded-md'><button onClick={() => handleButtonClick(cont)}></button>{cont.title}</li>))}
                </ul>
            </div>
        </div>
    );
}


export default function Dropdown({ data }: DropdownProps) {
    const {switchContext, setCurrentContext} = useContext(SwitchContext);
    const { title, type, content } = data;
    if (type === 'button') {
        return <ButtonDropdown data={data} switchContext={switchContext} setCurrentContext={setCurrentContext} />
    }

    function handleButtonClick(content: {title: string, context: string, num: number}){
        const currentSwitchContext = switchContext[content.context];
        console.log(currentSwitchContext)
        if (!currentSwitchContext) return;
        const [_, setCurrentNum] = currentSwitchContext;
        setCurrentNum(content.num);
        setCurrentContext(content.context);
    }

    return (
        <div className='relative group'>
            <button className='flex items-center rounded-lg text-black dark:text-white hover:bg-black/20'><span className='px-4 py-2'>{title}</span></button>
            <div className='p-2 rounded-lg min-w-36 absolute top-full right-0 bg-white dark:bg-black w-full group-hover:block hidden z-50'>
                <ul>
                    {content.map((cont, idx) => (<li key={idx} className="p-2 hover:bg-white/50 text-black dark:text-white rounded-md"><button onClick={() => handleButtonClick(cont)}>{cont.title}</button></li>))}
                </ul>
            </div>
        </div>
    );
}
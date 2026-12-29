import {useState, type ChangeEvent } from "react";
import { Icon } from "./Icon";

interface SearchProps {
    inputClassName: string;
    iconClassName: string;
    placeholder?: string;
}

export const SearchBar = ({inputClassName, iconClassName, placeholder}: SearchProps) => {
    const [query, setQuery] = useState<string>("");

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        setQuery(e.target.value);
    }
    return(
        <div className={`h-full w-full relative flex items-center justify-center`}>
            <Icon name="search" className={`absolute text-text-ghost ${iconClassName}`}/>
            <input 
            type="text" 
            placeholder={placeholder}
            value={query}
            onChange={handleInputChange}
            className={`border border-app-border rounded-full bg-app-input-bg outline-none focus:border-blue-500 transition-colors duration-200 ${inputClassName}`}/>
        </div>
    )
}
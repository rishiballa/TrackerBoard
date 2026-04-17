import { useEffect, useState } from "react";
import { json } from "stream/consumers";



export default function useLocalStorage<T>(key: string, initialValue: T[] ) {

    const [item,setItem]= useState<T[]>(initialValue)

    useEffect(()=>{

        const stored=localStorage.getItem(key);
        if(stored) {
            setItem(JSON.parse(stored))
        }
    },[])

    useEffect(()=>{
        localStorage.setItem(key,JSON.stringify(item))
    },[key,item])

    function addItem(item: T) {
        setItem((prev)=> [...prev,item])
    }

    function deleteItem(id: string) {
        setItem((prev)=> prev.filter((item: any)=>item.id !== id))
    }

    function editItem(id: string, updated: Partial<T>) {

       setItem((prev)=> prev.map((item:any)=> item.id === id ? {...item,...updated} : item))


    }
    return {item, addItem, deleteItem, editItem, setItem};









}
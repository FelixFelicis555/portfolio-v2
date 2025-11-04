import { useRef,useEffect } from 'react';
import LocomotiveScroll from "locomotive-scroll";
import { useLocation } from 'react-router-dom';
import imagesLoaded from "imagesloaded";
const useScroll=()=>{
    const scrollRef=useRef<HTMLDivElement>(null);
    const location=useLocation();
    useEffect(()=>{
       
        const images=document.querySelectorAll("img");
        const scroll=new LocomotiveScroll({
            el:scrollRef.current as HTMLElement,
            smooth:true,
            smartphone:{
                smooth:true,
            },
            tablet:{
                smooth:true,
                breakpoint:1024
            }
        })
        imagesLoaded(images,()=>{
            scroll.update();
        })
        return ()=>{
            if(scroll) scroll.destroy();
        }
    },[location])

    return {scrollRef};
}
export {useScroll};
import { useEffect, useState } from "react"

export const LoadingScreen = ({onComplete}) => {

    const [text, setText] = useState("");
    const fullText = "Discover what the universe has in store for you.";

    useEffect(()=>
    {
        let index = 0 ; 
        const interval = setInterval(()=>{
            setText(fullText.substring(0,index));
            index++;

            if(index > fullText.length){
                clearInterval(interval);

                setTimeout(()=>{
                    onComplete();
                },500);
            }
        }, 50);


        return () => {
            clearInterval(interval);
        }
    },[onComplete]);


    return <div className="fixed inset-0 z-50 bg-orange text-red-100 flex flex-col items-center justify-center">
        <div className="mb-4 text-4xl font-mono font-bold whitespace-pre-wrap text-center">
            {text} 
            {/* <span className="animate-blink ml-1"> |</span> */}

        </div>

        <div className="flex flex-col items-center gap-2">
  <div className="text-2xl">🕉️</div> 
  <div className="w-[200px] h-[4px] bg-gradient-to-r from-yellow-200 via-orange-400 to-red-500 rounded-full relative overflow-hidden shadow-inner">
    <div className="w-[40%] h-full bg-yellow-300 shadow-[0_0_20px_#facc15] animate-loading-bar"></div>
  </div>
</div>

    </div>
}
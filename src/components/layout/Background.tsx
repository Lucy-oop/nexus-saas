
export default function BackgroundEffects(){
    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
            {/* Indigo Glow */}
            <div className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-indigo-500/50 blur-[120px] dark:bg-indigo-600/20 mix-blend-multiply dark:mix-blend-screen" />
            {/* Purple Glow */}
            <div  className="absolute top-[20%] -right-[10%] w-[40vw] h-[40vw] rounded-full bg-purple-500/10 blur-[120px] dark:bg-purple-600/20 mix-blend-multiply dark:mix-blend-screen" />
            {/* blue Glow */}
            <div className="absolute -bottom-[20%] left-[20%] w--[60vw] h-[60vw] rounded-full bg-blue-500/20  blur-[120px] dark:bg-blue-600/20 mix-blend-multiply dark:mix-blend-screen" />
            
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay dark:opacity-10"/>
        </div>
    )
}
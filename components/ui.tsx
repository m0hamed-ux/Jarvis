import { useLocalParticipant } from "@livekit/components-react";
import { Pixelify_Sans } from "next/font/google";
import { FaMicrophone, FaCamera  } from "react-icons/fa";
import { TbScreenShare } from "react-icons/tb";

const pixelifySans = Pixelify_Sans({
  variable: "--font-pixelify-sans",
  subsets: ["latin"],
  weight: ["700"],
});
interface IconButtonProps {
    onClick: () => void;
    icon: React.ReactNode;
    status?: boolean;
}
interface StatusProps {
    status: string;
}
export function Loading() {
    return (
        <div className="w-full h-[100dvh] flex justify-center items-center bg-black">
            <p className={pixelifySans.className + " relative text-5xl animate-pulse text-[#1fd5f9] px-4 p-2 border-2 border-[#1fd5f9] before:contents-[''] before:absolute before:w-[120%] before:h-[50%] before:bg-black before:top-[50%] before:left-[50%] before:-translate-x-[50%] before:-translate-y-[50%] before:z-[-1] after:contents-[''] after:absolute after:w-[80%] after:h-[120%] after:bg-black after:top-[50%] after:left-[50%] after:-translate-x-[50%] after:-translate-y-[50%] after:z-[-1]"}>
                Jarvis
            </p>
        </div>
    )
}
export function IconButton({onClick, icon, status}: IconButtonProps) {
    return (
        <div onClick={onClick} className="relative p-3 rounded-full bg-white/10 bg-opacity-50 backdrop-blur-md cursor-pointer flex items-center justify-center">
            {icon}
            <span
                className={`absolute top-1 right-1 w-2 h-2 rounded-full ${status ? "bg-green-500" : "bg-red-500"}`}
            />
        </div>
    )
}
export function Controls() {
    const { localParticipant } = useLocalParticipant();
    return (
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-4 bg-white/10 bg-opacity-50 p-2 rounded-full backdrop-blur-md border border-white/20">
            <IconButton status={localParticipant?.isMicrophoneEnabled} onClick={() => {localParticipant.setMicrophoneEnabled(!localParticipant?.isMicrophoneEnabled)}} icon={<FaMicrophone size={20} color='white'/>} />
            <IconButton status={localParticipant?.isCameraEnabled} onClick={() => {
                try {
                    localParticipant.setMicrophoneEnabled(true);
                    localParticipant.setCameraEnabled(!localParticipant?.isCameraEnabled, { facingMode: 'environment' });
                } catch (e) {
                    alert("Error");
                }
            }} icon={<FaCamera size={20} color='white'/>} />
            <IconButton status={localParticipant?.isScreenShareEnabled} onClick={() => {
                try{
                    localParticipant.setMicrophoneEnabled(true); localParticipant.setScreenShareEnabled(!localParticipant?.isScreenShareEnabled)
                } catch(e){
                    alert("This feature is only for PC");
                }
            }} icon={<TbScreenShare size={20} color='white'/>} />
            <IconButton
                status={false}
                onClick={() => {
                    if (typeof window !== "undefined") {
                        window.location.href = "/";
                    }
                }}
                icon={
                    <svg width="20" height="20" viewBox="0 0 24 24" stroke="white" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                }
            />
        </div>
    )
}
export function Status({status}: StatusProps) {
    return (
        <div className="absolute z-1 top-5 left-1/2 -translate-x-1/2 flex gap-4 bg-white/10 bg-opacity-50 p-2 px-3 rounded-full backdrop-blur-md border border-white/20 text-white text-sm">
            {status}...
        </div>
    )
}
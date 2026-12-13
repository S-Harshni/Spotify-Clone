"use client";

import useLoadImage from "@/hooks/useLoadImage";
import { Song } from "@/types";
import Image from "next/image";
import { asset } from "@/libs/asset";

interface MediaItemProps {
    data: Song;
    onClick?: (id: string) => void;
}
const MediaItem: React.FC<MediaItemProps> = ({
    data,
    onClick
}) => {
    const imageUrl = useLoadImage(data);

    const handleClick = () => {
        if (onClick) {
            return onClick (data.id);
        }
    }
    return (
        <button
            type="button"
            onClick={handleClick}
            className="
             flex
             items-center
             gap-x-3
             cursor-pointer
             hover:bg-neutral-800/50
             w-full
             p-2
             rounded-md
             text-left
             focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent
            "
        >
            <div
                className="
                 relative
                 rounded-md
                 min-h-[48px]
                 min-w-[48px]
                 overflow-hidden
                "
            >
                <Image 
                    fill
                    src ={imageUrl || asset('/images/liked.png')}
                    alt = ""
                    className="object-cover"
                />
            </div>
            <div className="
                flex
                flex-col
                gap-y-1
                overflow-hidden
            ">
                <p className="text-white truncate">
                    {data.title}
                </p>
                <p className="text-neutral-400 text-sm truncate">
                    {data.author}
                </p>
            </div>
        </button>
    );
}

export default MediaItem;
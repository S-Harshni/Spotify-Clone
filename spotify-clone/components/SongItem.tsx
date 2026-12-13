"use client";

import useLoadImage from "@/hooks/useLoadImage";
import { Song } from "@/types";
import Image from "next/image";
import PlayButton from "./PlayButton";
import { asset } from "@/libs/asset";

interface SongItemProps {
    data: Song;
    onClick: (id: string) => void
}
const SongItem: React.FC<SongItemProps> = ({
    data,
    onClick
}) => {
    const imagePath = useLoadImage (data);

    return (
        <button
            type="button"
            aria-label={`Play ${data.title} by ${data.author}`}
            onClick={() => onClick(data.id)}
            className="
                relative
                group
                flex
                flex-col
                items-center
                justify-center
                rounded-md
                overflow-hidden
                gap-x-4
                bg-neutral-400/5
                cursor-pointer
                hover:bg-neutral-400/10
                transition
                p-3
                text-left
                focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent
            "
        >
            <div
                className="
                    relative
                    aspect-square
                    w-full
                    h-full
                    rounded-md
                    overflow-hidden
                "
            >
                <Image
                    className="object-cover"
                    src= {imagePath || asset('/images/liked.png')}
                    fill
                    alt ="" 
                />
            </div>
            <div className="flex flex-col items-start w-full pt-4 gap-y-1">
                <p className="font-semibold truncate w-full">
                    {data.title}
                </p>
                <p
                    className="
                        text-neutral-400
                        text-sm
                        pb-4
                        w-full
                        truncate
                    "
                >
                    By {data.author}
                </p>
            </div>
            <div className="
                absolute
                bottom-24
                right-5
            ">
                <PlayButton />
            </div>
        </button>
    );
}

export default SongItem;
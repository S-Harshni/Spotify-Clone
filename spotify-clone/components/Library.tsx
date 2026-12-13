"use client";

import { TbPlaylist } from "react-icons/tb";
import { AiOutlinePlus } from "react-icons/ai";
import useAuthModal from "@/hooks/useAuthModal";
import { useUser } from "@/hooks/useUser";
import useUploadModal from "@/hooks/useUploadModal";
import { Song } from "@/types";
import MediaItem from "./MediaItem";
import useOnPlay from "@/hooks/useOnPlay";

interface LibraryProps {
    songs: Song[];
}

const Library: React.FC<LibraryProps> = ({
    songs
}) => {
    const authModal = useAuthModal();
    const UploadModal = useUploadModal();
    const { user } = useUser();
    const onPlay = useOnPlay(songs);

    const onClick = () => {
        if (!user) {
            return authModal.onOpen();
        }

        return UploadModal.onOpen();
    };

    return (
        <div className="flex flex-col">
            <div
             className="
              flex
              items-center
              justify-between
              px-5
              pt-4
             "
            >
                <div
                 className="
                  inline-flex
                  items-center
                  gap-x-2
                 "
                >
                    <TbPlaylist className="text-neutral-400" size={26}/>
                    <p
                     className="
                      text-neutral-400
                      font-medium
                      text-md
                     "
                    >
                        Your Library
                    </p>
                </div>
                <button
                 type="button"
                 onClick={onClick}
                 aria-label="Upload a song"
                 className="rounded-full p-1 text-neutral-400 hover:text-white transition"
                >
                    <AiOutlinePlus size={20} aria-hidden />
                </button>
            </div>
            <section aria-label="Your library" className="
             flex
             flex-col
             gap-y-2
             mt-4
             px-3
            ">
                {songs.length === 0 && (
                    <p className="px-2 text-sm text-neutral-500">No uploads yet. Use + to add a track.</p>
                )}
                {songs.map((item) =>(
                    <MediaItem
                        onClick={(id: string) => onPlay(id)}
                        key={item.id}
                        data={item}
                    />
                ))}

            </section>
        </div>
    );
}

export default Library;

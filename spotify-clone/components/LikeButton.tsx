"use client";

import useAuthModal from "@/hooks/useAuthModal";
import { useSessionContext  } from "@supabase/auth-helpers-react";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/useUser";
import { useEffect, useState } from "react";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import toast from "react-hot-toast";


interface LikeButtonProps {
    songId: string;
};

const LikeButton: React.FC<LikeButtonProps> =({
    songId
}) => {
    const router = useRouter();
    const { supabaseClient } = useSessionContext();

    const authModal = useAuthModal();
    const { user } = useUser();

    const[isLiked, SetIsLiked] = useState(false); 

    useEffect(() => {
        if (!user?.id){
            return;
        }   
        const fetchData = async () => {
            const {data, error} = await supabaseClient
            .from ('liked_songs')
            .select('*')
            .eq('user_id', user.id)
            .eq('song_id', songId)
            .single()

            if (!error && data) {
                SetIsLiked (true);
            }
        };
        fetchData();
    }, [songId, supabaseClient, user?.id]);

    const Icon = isLiked ? AiFillHeart : AiOutlineHeart;

    const handleLike = async () => {
        if (!user) {
            return authModal.onOpen();
        }

        if(isLiked){
            const {error} = await supabaseClient
                .from('liked_songs')
                .delete()
                .eq('user_id', user.id)
                .eq('song_id', songId);
            if (error){
                toast.error(error.message);
            } else {
                SetIsLiked(false);
            }
        } else {
            const {error} = await supabaseClient
            .from ('liked_songs')
            .insert({
                song_id: songId,
                user_id: user.id
            });
            
            if(error){
                toast.error(error.message);
            } else {
                SetIsLiked (true);
                toast.success('Liked!');
            }
        }
        router.refresh();
    }
    return (
        <button
            type="button"
            onClick={handleLike}
            aria-label={isLiked ? 'Remove from liked songs' : 'Add to liked songs'}
            aria-pressed={isLiked}
            className="
                hover:opacity-75
                transition
            "
        >
            <Icon className={isLiked ? 'text-accent' : 'text-white'} aria-hidden size={25}/>
        </button>
    );
}

export default LikeButton;
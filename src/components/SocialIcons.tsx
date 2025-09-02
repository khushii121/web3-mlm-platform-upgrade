import { FaTelegram, FaYoutube } from "react-icons/fa";

export default function SocialIcons() {
    return (
        <div className="flex items-center justify-center gap-3 mb-2">
            <a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 bg-blue-500 text-white rounded-full hover:bg-blue-700"
            >
                <FaTelegram size={20} />
            </a>
            <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 bg-red-500 text-white rounded-full hover:bg-red-700"
            >
                <FaYoutube size={20} />
            </a>
        </div>
    );
}

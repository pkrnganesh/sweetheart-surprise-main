import React from "react";

export const CloudDecoration = ({ className }: { className?: string }) => {
    return (
        <svg
            viewBox="0 0 320 200"
            className={className}
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M260.6 69.8c-7.3-33.6-37-58.8-72.3-58.8-27.1 0-51 14.9-63.7 37.1-5.1-4-11.4-6.4-18.4-6.4-15.6 0-28.5 11.6-30.6 26.6C30.9 70 0 108.6 0 155c0 41.4 33.6 75 75 75h200c41.4 0 75-33.6 75-75 0-39-29.8-71.1-67.4-74.8z"
            />
        </svg>
    );
};

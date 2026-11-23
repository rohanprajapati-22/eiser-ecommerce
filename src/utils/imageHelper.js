const API_URL = process.env.REACT_APP_API_URL;
const BACKEND_URL = API_URL.replace(/\/api\/?$/, "");

const FRONTEND_URL = window.location.origin;

export const getImageUrl = (imageUrl) => {
    if (!imageUrl) {
        return "/img/no-image.png";
    }

    // Existing template images
    if (imageUrl.startsWith("/img/")) {
        return `${FRONTEND_URL}${imageUrl}`;
    }

    // Newly uploaded backend images
    if (imageUrl.startsWith("/uploads/")) {
        return `${BACKEND_URL}${imageUrl}`;
    }

    return imageUrl;
};
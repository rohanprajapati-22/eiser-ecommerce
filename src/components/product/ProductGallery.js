
import React from "react";
import { getImageUrl } from "../../utils/imageHelper";

const ProductGallery = ({ product }) => {
    return (
        <div className="col-lg-6">
            <div className="s_product_img">
                <img
                    className="d-block w-100"
                     src={getImageUrl(product.imageUrl)}
                    alt={product.name}
                />
            </div>
        </div>
    );
};

export default ProductGallery;

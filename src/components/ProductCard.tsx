import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Product } from '../data/products';
import { Eye } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const isNumericPrice = /^\d+$/.test(product.price);

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group bg-white rounded-[4px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 border border-[#F5E8E5] flex flex-col h-full"
    >
      <Link to={`/products/${product.id}`} className="block relative aspect-[4/5] overflow-hidden bg-[var(--color-surface)]">
        {/* সব real product image public/image/products folder-এর ভিতরে replace করতে হবে। */}
        <OptimizedImage
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
          width={400}
          height={500}
        />
        <div className="absolute inset-0 bg-[#332D2B]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center">
          <span className="p-4 bg-white text-[#332D2B] rounded-full shadow-2xl transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500 delay-100">
            <Eye className="w-5 h-5" />
          </span>
        </div>
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-[2px] text-[9px] font-bold text-[#332D2B] border border-primary/20 uppercase tracking-[0.2em] shadow-sm">
            {product.category}
          </span>
        </div>
      </Link>

      <div className="p-8 flex flex-col flex-grow">
        <div className="flex-grow">
          <h3 className="text-xl font-bold text-[#332D2B] group-hover:text-primary transition-colors duration-500 font-serif leading-tight">
            {product.name}
          </h3>
          <p className="mt-4 text-xl font-bold text-primary font-serif">
            {isNumericPrice && "৳"}{product.price}
          </p>
        </div>
        
        <Link
          to={`/products/${product.id}`}
          className="mt-8 block w-full text-center py-4 rounded-[2px] border border-[#332D2B] text-[#332D2B] font-bold hover:bg-[#332D2B] hover:text-white transition-all duration-500 text-[10px] uppercase tracking-[0.2em]"
        >
          অর্ডার করুন
        </Link>
      </div>
    </motion.div>
  );
};

export default ProductCard;

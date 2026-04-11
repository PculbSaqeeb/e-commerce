import React from 'react';
import Skeleton from './Skeleton';


export const ProductSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl border shadow-sm flex flex-col h-full">
    <Skeleton height="16rem" borderRadius="1rem" className="mb-4" />
    <div className="flex-grow">
      <Skeleton width="80%" height="1.5rem" className="mb-2" />
      <Skeleton width="100%" height="1rem" className="mb-1" />
      <Skeleton width="60%" height="1rem" className="mb-4" />
    </div>
    <div className="flex justify-between items-center mt-4 pt-4 border-t">
      <Skeleton width="4rem" height="1.75rem" />
      <Skeleton width="6rem" height="2.5rem" borderRadius="0.75rem" />
    </div>
  </div>
);

export const DetailSkeleton = () => (
  <div className="bg-gray-50 dark:bg-gray-800 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto">
      <Skeleton width="12rem" height="1.5rem" className="mb-8" />
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-8 aspect-square flex items-center justify-center bg-gray-50 dark:bg-gray-800">
            <Skeleton width="100%" height="100%" borderRadius="1.5rem" />
          </div>
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <Skeleton width="6rem" height="1.25rem" className="mb-4" />
            <Skeleton width="90%" height="2.5rem" className="mb-4" />
            <Skeleton width="30%" height="2rem" className="mb-8" />
            <div className="border-t border-b py-6 mb-8">
              <Skeleton width="40%" height="1.25rem" className="mb-2" />
              <Skeleton width="100%" height="1rem" className="mb-1" />
              <Skeleton width="95%" height="1rem" className="mb-1" />
              <Skeleton width="40%" height="1rem" />
            </div>
            <Skeleton height="3.5rem" borderRadius="1rem" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const CategorySkeleton = () => (
  <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
    {[...Array(7)].map((_, i) => (
      <Skeleton 
        key={i} 
        width={80 + Math.random() * 40} 
        height="2.5rem" 
        borderRadius="9999px" 
        className="flex-shrink-0"
      />
    ))}
  </div>
);

export const TitleSkeleton = () => (
  <div className="py-1">
    <Skeleton width="16rem" height="2.25rem" borderRadius="0.5rem" />
  </div>
);
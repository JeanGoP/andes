import image_d7e89f52028a81bb439979eddad81a2fc2e28cab from 'figma:asset/d7e89f52028a81bb439979eddad81a2fc2e28cab.png';
import image_8511e0a24e3a4ee2dde788c2c2bf094e38177704 from 'figma:asset/8511e0a24e3a4ee2dde788c2c2bf094e38177704.png';
import image_70b79144010ab5c417bc0a49e45fc845a2453faf from 'figma:asset/70b79144010ab5c417bc0a49e45fc845a2453faf.png';
import image_21ef9d528d1d43ba5b2b1bc237664e05655d9db8 from 'figma:asset/21ef9d528d1d43ba5b2b1bc237664e05655d9db8.png';
import image_79e7a4d71a04d127b7e896a3d5d80c2fc1456555 from 'figma:asset/79e7a4d71a04d127b7e896a3d5d80c2fc1456555.png';
import image_66de8aa58fc29d790f80a57776451a2aaf71934b from 'figma:asset/66de8aa58fc29d790f80a57776451a2aaf71934b.png';
import image_be766ed63f6975135b0dae8b07983f84eb3ec518 from 'figma:asset/be766ed63f6975135b0dae8b07983f84eb3ec518.png';
import image_66de8aa58fc29d790f80a57776451a2aaf71934b from 'figma:asset/66de8aa58fc29d790f80a57776451a2aaf71934b.png';
import image_79e7a4d71a04d127b7e896a3d5d80c2fc1456555 from 'figma:asset/79e7a4d71a04d127b7e896a3d5d80c2fc1456555.png';
import image_5e731d8af48781610eadbc2c3bf273d063c410a6 from 'figma:asset/5e731d8af48781610eadbc2c3bf273d063c410a6.png';
import image_79e7a4d71a04d127b7e896a3d5d80c2fc1456555 from 'figma:asset/79e7a4d71a04d127b7e896a3d5d80c2fc1456555.png';
import image_79e7a4d71a04d127b7e896a3d5d80c2fc1456555 from 'figma:asset/79e7a4d71a04d127b7e896a3d5d80c2fc1456555.png';
import image_c42369aa8171c4181584d11c55f954ee8bc00eeb from 'figma:asset/c42369aa8171c4181584d11c55f954ee8bc00eeb.png';
import image_79e7a4d71a04d127b7e896a3d5d80c2fc1456555 from 'figma:asset/79e7a4d71a04d127b7e896a3d5d80c2fc1456555.png';
import image_092ea0f40e8090e9fc98a6cffa59bd4229b6bd00 from 'figma:asset/092ea0f40e8090e9fc98a6cffa59bd4229b6bd00.png';
import React, { useState } from 'react'

const ERROR_IMG_SRC =
  image_d7e89f52028a81bb439979eddad81a2fc2e28cab

export function ImageWithFallback(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [didError, setDidError] = useState(false)

  const handleError = () => {
    setDidError(true)
  }

  const { src, alt, style, className, ...rest } = props

  return didError ? (
    <div
      className={`inline-block bg-gray-100 text-center align-middle ${className ?? ''}`}
      style={style}
    >
      <div className="flex items-center justify-center w-full h-full">
        <img src={ERROR_IMG_SRC} alt="Error loading image" {...rest} data-original-url={src} />
      </div>
    </div>
  ) : (
    <img src={src} alt={alt} className={className} style={style} {...rest} onError={handleError} />
  )
}

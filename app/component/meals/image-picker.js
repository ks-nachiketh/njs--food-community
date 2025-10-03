'use client';

import { useRef, useState } from 'react';
import classes from './image-picker.module.css'
import Image from 'next/image';

export default function ImagePicker({ label, name }) {

    const [pickedImage, setPickedImage] = useState();
    const imageInput = useRef();

    function handlePickClick() {
        imageInput.current.click();
    }

    function handleImageChange(event) {
        const file = event.target.files[0];

        if (!file) {
            setPickedImage(null);
            return;
        }

        const filerReader = new FileReader();
        filerReader.onload = () => {
            setPickedImage(filerReader.result);
        };
        filerReader.readAsDataURL(file);
    }

    return <div className={classes.picker}>

        <label htmlFor={name}>{label}</label>

        <div className={classes.controls}>

            <div className={classes.preview}>
                {!pickedImage && <p> No Image Picker Yet.</p>}
                {pickedImage && <Image
                    src={pickedImage}
                    alt="Image selected by the user"
                    fill={true}
                />}
            </div>
            <input
                className={classes.input}
                type="file"
                id={name}
                accept='image/png, image/jpeg'
                name={name}
                ref={imageInput}
                // to select multiple files
                // multiple
                onChange={handleImageChange}
                
            />

            <button
                onClick={handlePickClick}
                className={classes.button}
                type='button'>
                Pick an Image
            </button>
        </div>
    </div>
}
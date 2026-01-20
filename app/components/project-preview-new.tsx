import styles from './project-preview-new.module.css'
import {arrayBufferToBase64, Project} from "@/api/project";
import Image from "next/image";
import image_bg from "@/public/image_bg.png";
import {addBasePath} from "next/dist/client/add-base-path";
import {useEffect, useRef} from "react";

export default function ProjectPreviewNew({project}: { project: Project }) {
    const imagePreview = useRef<HTMLImageElement>(null);

    useEffect(() => {
        if (imagePreview.current)
            if (project.quickPeekPicture)
                imagePreview.current.src = "data:image/png;base64," + arrayBufferToBase64(project.quickPeekPicture);
            else
                imagePreview.current.src = image_bg.src;
    }, [project.quickPeekPicture, imagePreview]);

    return (
        <div className={styles.preview} onClick={() => {
            window.location.href = addBasePath('/project?id=' + project.id)
        }}>
            <div className={styles.preview_image}>
                <Image src={image_bg} alt={"Фото проекта " + project.name} fill={true} ref={imagePreview}/>
            </div>
            <h3 className={styles.preview_name}>{project.name}</h3>
            <p className={styles.preview_description}>{project.quickPeek}</p>
        </div>
    )
}
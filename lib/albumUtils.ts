/**
 * Creates a single album image from multiple base64 image strings and initiates a download.
 * @param images An array of base64 encoded image strings (or null for failures).
 * @param labels An array of labels corresponding to the images.
 * @param filename The desired filename for the downloaded album.
 */
export const createAndDownloadAlbum = async (
    images: (string | null)[], 
    labels: string[],
    filename: string = 'image-thru-time-album.jpeg'
): Promise<void> => {
    
    const imagePromises = images.map((base64, index) => {
        if (!base64) return Promise.resolve(null);
        return new Promise<{ img: HTMLImageElement; label: string; index: number }>((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve({ img, label: labels[index], index });
            img.onerror = (err) => {
                console.error(`Failed to load image at index ${index}:`, err);
                // Resolve with null so Promise.all doesn't fail for a single bad image
                resolve(null); 
            };
            img.src = `data:image/jpeg;base64,${base64}`;
        });
    });
    
    const loadedImageResults = await Promise.all(imagePromises);
    const validLoadedImages = loadedImageResults.filter((result): result is { img: HTMLImageElement; label: string; index: number } => result !== null);

    if (validLoadedImages.length === 0) {
        throw new Error("No valid images available to create an album.");
    }

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        throw new Error("Could not get canvas context.");
    }

    const gridCols = 3;
    const gridRows = 3; // Fixed 3x3 grid for 9 eras
    const padding = 30;
    const labelAreaHeight = 60;
    
    const firstValidImage = validLoadedImages[0].img;
    const individualWidth = firstValidImage.naturalWidth;
    const individualHeight = firstValidImage.naturalHeight;
    
    const itemHeightWithLabel = individualHeight + labelAreaHeight;

    canvas.width = (individualWidth * gridCols) + (padding * (gridCols + 1));
    canvas.height = (itemHeightWithLabel * gridRows) + (padding * (gridRows + 1));

    // A dark background matching the app's theme
    ctx.fillStyle = '#0c0a24';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Create a map for easy lookup
    const imageMap = new Map(validLoadedImages.map(item => [item.index, item]));

    for (let index = 0; index < 9; index++) {
        const row = Math.floor(index / gridCols);
        const col = index % gridCols;
        
        const imageContainerX = padding + col * (individualWidth + padding);
        const imageContainerY = padding + row * (itemHeightWithLabel + padding);
        
        const imageData = imageMap.get(index);

        if (imageData) {
            ctx.drawImage(imageData.img, imageContainerX, imageContainerY, individualWidth, individualHeight);
            ctx.strokeStyle = 'rgba(0, 255, 255, 0.3)';
            ctx.lineWidth = 4;
            ctx.strokeRect(imageContainerX, imageContainerY, individualWidth, individualHeight);
        } else {
            // Draw a placeholder for failed images
            ctx.fillStyle = 'rgba(0,0,0,0.3)';
            ctx.fillRect(imageContainerX, imageContainerY, individualWidth, individualHeight);
            ctx.strokeStyle = 'rgba(255, 0, 255, 0.3)';
            ctx.lineWidth = 2;
            ctx.strokeRect(imageContainerX, imageContainerY, individualWidth, individualHeight);
            ctx.font = '24px "Kantumruy Pro", sans-serif';
            ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText("Generation Failed", imageContainerX + individualWidth / 2, imageContainerY + individualHeight / 2);
        }

        const label = labels[index];
        const labelY = imageContainerY + individualHeight + (labelAreaHeight / 2);
        ctx.font = 'bold 32px "Kantumruy Pro", sans-serif';
        ctx.fillStyle = 'rgba(200, 220, 255, 0.9)';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
        ctx.shadowBlur = 5;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, imageContainerX + individualWidth / 2, labelY, individualWidth - 10);
        ctx.shadowBlur = 0;
    }

    // Add Credit Overlay
    ctx.font = '24px "Kantumruy Pro", sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    const creditText = '@Created by callmegodyato. Powered by Gemini 2.5';
    ctx.fillText(creditText, canvas.width - padding, canvas.height - padding / 2);

    // Download the final image
    const dataUrl = canvas.toDataURL('image/jpeg', 1.0);
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};
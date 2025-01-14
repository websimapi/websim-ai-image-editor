import { useState, useRef, useEffect } from 'react';

export const useImageEditor = (room) => {
  const [currentImage, setCurrentImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const canvasRef = useRef(null);
  const [textControls, setTextControls] = useState({
    text: '',
    font: 'Arial',
    size: 24,
    color: '#000000',
    position: null
  });
  const [originalImageData, setOriginalImageData] = useState(null);
  const [currentSelection, setCurrentSelection] = useState(null);
  const [isShiftPressed, setIsShiftPressed] = useState(false);
  const [isCtrlPressed, setIsCtrlPressed] = useState(false);
  const [selectionCanvas, setSelectionCanvas] = useState(null);
  const [selectionCtx, setSelectionCtx] = useState(null);
  const [color, setColor] = useState('#ffffff');
  const [tool, setTool] = useState('magicWand');

  const handleImageGenerate = async (prompt) => {
    if (!prompt.trim()) {
      alert('Please enter a prompt!');
      return;
    }

    setIsLoading(true);

    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.src = prompt;
    image.alt = prompt;

    image.onload = async function() {
      setIsLoading(false);
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      ctx.drawImage(image, 0, 0);
      setOriginalImageData(ctx.getImageData(0, 0, canvas.width, canvas.height));
      setCurrentImage(image);
    };
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      try {
        const blob = await new Promise(resolve => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.readAsArrayBuffer(file);
        });

        const imageUrl = await room.upload(file);

        const uploadedImage = new Image();
        uploadedImage.onload = function() {
          setCurrentImage(uploadedImage);
          const canvas = canvasRef.current;
          const ctx = canvas.getContext('2d');
          canvas.width = uploadedImage.naturalWidth;
          canvas.height = uploadedImage.naturalHeight;
          ctx.drawImage(uploadedImage, 0, 0);
          setOriginalImageData(ctx.getImageData(0, 0, canvas.width, canvas.height));
        };
        uploadedImage.src = URL.createObjectURL(file);

      } catch (error) {
        console.error('Error uploading image:', error);
        alert('Failed to upload image. Please try again.');
      }
    }
  };

  const handleToolSelect = (tool) => {
    setTool(tool);
  };

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);

    if (tool === 'text') {
      handleTextTool(e.clientX, e.clientY, x, y);
      return;
    }

    if (!isShiftPressed && !isCtrlPressed) {
      setCurrentSelection(null);
    }
    const imageData = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height);
    const newSelection = magicWandSelect(imageData, Math.round(x), Math.round(y), 32);
    if (isShiftPressed || isCtrlPressed) {
      if (currentSelection) {
        for (let i = 0; i < currentSelection.length; i++) {
          currentSelection[i] = currentSelection[i] || newSelection[i];
        }
      } else {
        setCurrentSelection(newSelection);
      }
    } else {
      setCurrentSelection(newSelection);
    }
    drawSelectionOverlay();
  };

  const magicWandSelect = (imageData, startX, startY, tolerance) => {
    const width = imageData.width;
    const height = imageData.height;
    const pixels = imageData.data;
    const visited = new Uint8Array(width * height);
    const selected = new Uint8Array(width * height);
    const startPos = (startY * width + startX) * 4;
    const startR = pixels[startPos];
    const startG = pixels[startPos + 1];
    const startB = pixels[startPos + 2];
    const stack = [[startX, startY]];
    while (stack.length) {
      const [x, y] = stack.pop();
      const pos = y * width + x;
      if (x < 0 || x >= width || y < 0 || y >= height || visited[pos]) {
        continue;
      }
      const pixelPos = pos * 4;
      const r = pixels[pixelPos];
      const g = pixels[pixelPos + 1];
      const b = pixels[pixelPos + 2];
      const colorDiff = Math.sqrt(Math.pow(r - startR, 2) + Math.pow(g - startG, 2) + Math.pow(b - startB, 2));
      if (colorDiff <= tolerance) {
        visited[pos] = 1;
        selected[pos] = 1;
        stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
      }
    }
    return selected;
  };

  const drawSelectionOverlay = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.putImageData(originalImageData, 0, 0);
    if (!currentSelection) return;
    const width = canvas.width;
    const height = canvas.height;
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const pos = y * width + x;
        if (currentSelection[pos]) {
          const isEdge = x > 0 && !currentSelection[pos - 1] || x < width - 1 && !currentSelection[pos + 1] || y > 0 && !currentSelection[pos - width] || y < height - 1 && !currentSelection[pos + width];
          if (isEdge) {
            ctx.fillStyle = 'white';
            ctx.fillRect(x - 1, y - 1, 3, 3);
            ctx.strokeStyle = 'black';
            ctx.strokeRect(x - 1, y - 1, 3, 3);
          }
        }
      }
    }
  };

  const handleSaveImage = async () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = 'edited-image.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleAddToGallery = async () => {
    const canvas = canvasRef.current;
    const promptInput = document.getElementById('promptInput');
    const prompt = promptInput.value.trim();
    if (!prompt) {
      alert('Please enter a prompt!');
      return;
    }

    try {
      const sourceImage = currentImage;
      const newEntry = {
        prompt,
        timestamp: new Date().toISOString(),
        username: room.party.client.username,
        type: tool, // Include the tool type
        modifications: {} // Store any tool-specific modifications
      };

      // Add tool-specific data
      if (tool === 'text') {
        newEntry.modifications.text = textControls.text;
        newEntry.modifications.font = textControls.font;
        newEntry.modifications.size = textControls.size;
        newEntry.modifications.color = textControls.color;
      }

      const promptHistory = sourceImage ? 
        [...(sourceImage.promptHistory || [{
          prompt: sourceImage.prompt,
          timestamp: sourceImage.created_at,
          username: sourceImage.username
        }])] : [];

      promptHistory.push(newEntry);

      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      const file = new File([blob], 'edited-image.png', { type: 'image/png' });
      const imageUrl = await room.upload(file);

      await room.collection('gallery_images').create({
        prompt,
        imageUrl,
        views: 0,
        uses: 0,
        modified: true,
        promptHistory,
        sourceImageId: sourceImage?.id
      });

      alert('Image added to gallery successfully!');
      // Reset the input
      promptInput.value = '';
    } catch (error) {
      console.error('Error adding to gallery:', error);
      alert('Failed to add image to gallery. Please try again.');
    }
  };

  const handleColorChange = (color) => {
    setColor(color);
  };

  const handleTextTool = (clientX, clientY, canvasX, canvasY) => {
    const textControls = { ...textControls };
    textControls.position = { x: canvasX, y: canvasY };
    setTextControls(textControls);
  };

  const handleTextChange = (text) => {
    const textControls = { ...textControls };
    textControls.text = text;
    setTextControls(textControls);
  };

  const handleFontChange = (font) => {
    const textControls = { ...textControls };
    textControls.font = font;
    setTextControls(textControls);
  };

  const handleSizeChange = (size) => {
    const textControls = { ...textControls };
    textControls.size = size;
    setTextControls(textControls);
  };

  const handleColorTextChange = (color) => {
    const textControls = { ...textControls };
    textControls.color = color;
    setTextControls(textControls);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.font = `${textControls.size}px ${textControls.font}`;
    ctx.fillStyle = textControls.color;
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    if (textControls.position) {
      ctx.fillText(textControls.text, textControls.position.x, textControls.position.y);
    }
  }, [textControls]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.shiftKey) {
        setIsShiftPressed(true);
      }
      if (e.ctrlKey) {
        setIsCtrlPressed(true);
      }
    };

    const handleKeyUp = (e) => {
      if (!e.shiftKey) {
        setIsShiftPressed(false);
      }
      if (!e.ctrlKey) {
        setIsCtrlPressed(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  return {
    currentImage,
    canvas: canvasRef,
    handleImageGenerate,
    handleImageUpload,
    handleToolSelect,
    handleCanvasClick,
    handleSaveImage,
    handleAddToGallery,
    handleColorChange,
    textControls,
    isLoading
  };
};

window.useImageEditor = useImageEditor;
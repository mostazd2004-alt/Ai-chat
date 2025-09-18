<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Image to PDF Converter</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: {
                            50: '#f0f9ff',
                            100: '#e0f2fe',
                            200: '#bae6fd',
                            300: '#7dd3fc',
                            400: '#38bdf8',
                            500: '#0ea5e9',
                            600: '#0284c7',
                            700: '#0369a1',
                            800: '#075985',
                            900: '#0c4a6e',
                        }
                    }
                }
            }
        }
    </script>
    <style>
        .dropzone {
            border: 2px dashed #7dd3fc;
            transition: all 0.3s ease;
        }
        .dropzone.active {
            border-color: #0ea5e9;
            background-color: #f0f9ff;
        }
        .image-preview {
            transition: all 0.2s ease;
        }
        .image-preview:hover {
            transform: scale(1.02);
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        }
        .sortable-ghost {
            opacity: 0.5;
            background: #e0f2fe;
        }
        @media (prefers-color-scheme: dark) {
            body {
                background-color: #1e293b;
                color: #f8fafc;
            }
            .dropzone {
                border-color: #475569;
                background-color: #334155;
            }
            .dropzone.active {
                border-color: #7dd3fc;
                background-color: #1e40af;
            }
            .card {
                background-color: #334155;
            }
        }
    </style>
</head>
<body class="min-h-screen bg-gray-50 text-gray-900">
    <div class="container mx-auto px-4 py-8">
        <header class="mb-12 text-center">
            <h1 class="text-3xl md:text-4xl font-bold text-primary-600 mb-2">Image to PDF Converter</h1>
            <p class="text-gray-600 dark:text-gray-300">Convert your images to PDF quickly and easily</p>
        </header>

        <main>
            <div class="max-w-3xl mx-auto">
                <!-- Upload Section -->
                <div class="card bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden mb-8 transition-all duration-300">
                    <div class="p-6">
                        <div id="dropzone" class="dropzone rounded-lg p-8 text-center cursor-pointer">
                            <div class="flex flex-col items-center justify-center space-y-4">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                </svg>
                                <h3 class="text-lg font-medium text-gray-700 dark:text-gray-200">Drag & drop images here</h3>
                                <p class="text-sm text-gray-500 dark:text-gray-400">or</p>
                                <label for="fileInput" class="px-6 py-2 bg-primary-500 hover:bg-primary-600 text-white font-medium rounded-lg transition-colors duration-300 cursor-pointer">
                                    Select Images
                                </label>
                                <input id="fileInput" type="file" accept="image/*" multiple class="hidden">
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Preview Section -->
                <div id="previewSection" class="hidden">
                    <div class="flex items-center justify-between mb-4">
                        <h2 class="text-xl font-semibold text-gray-800 dark:text-gray-100">Your Images</h2>
                        <div class="flex space-x-2">
                            <button id="clearBtn" class="px-4 py-2 text-sm text-red-500 hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors duration-300">
                                Clear All
                            </button>
                            <button id="convertBtn" class="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors duration-300">
                                Convert to PDF
                            </button>
                        </div>
                    </div>

                    <div id="imageList" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-8">
                        <!-- Images will be added here -->
                    </div>
                </div>

                <!-- Download Section -->
                <div id="downloadSection" class="hidden">
                    <div class="card bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden p-6 text-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 text-green-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h3 class="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">PDF Ready!</h3>
                        <p class="text-gray-600 dark:text-gray-300 mb-6">Your PDF has been generated successfully.</p>
                        <button id="downloadBtn" class="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors duration-300">
                            Download PDF
                        </button>
                        <button id="newConversionBtn" class="mt-4 px-4 py-2 text-primary-500 hover:text-primary-600 dark:hover:text-primary-400 text-sm font-medium rounded-lg transition-colors duration-300">
                            Start New Conversion
                        </button>
                    </div>
                </div>
            </div>
        </main>
    </div>

    <script>
        document.addEventListener('DOMContentLoaded', function() {
            // DOM Elements
            const fileInput = document.getElementById('fileInput');
            const dropzone = document.getElementById('dropzone');
            const previewSection = document.getElementById('previewSection');
            const imageList = document.getElementById('imageList');
            const clearBtn = document.getElementById('clearBtn');
            const convertBtn = document.getElementById('convertBtn');
            const downloadSection = document.getElementById('downloadSection');
            const downloadBtn = document.getElementById('downloadBtn');
            const newConversionBtn = document.getElementById('newConversionBtn');

            // State
            let images = [];
            let pdfBlob = null;

            // Event Listeners
            fileInput.addEventListener('change', handleFileSelect);
            dropzone.addEventListener('dragover', handleDragOver);
            dropzone.addEventListener('dragleave', handleDragLeave);
            dropzone.addEventListener('drop', handleDrop);
            clearBtn.addEventListener('click', clearAllImages);
            convertBtn.addEventListener('click', convertToPDF);
            downloadBtn.addEventListener('click', downloadPDF);
            newConversionBtn.addEventListener('click', startNewConversion);

            // Functions
            function handleFileSelect(e) {
                const files = Array.from(e.target.files);
                if (files.length > 0) {
                    processFiles(files);
                }
            }

            function handleDragOver(e) {
                e.preventDefault();
                e.stopPropagation();
                dropzone.classList.add('active');
            }

            function handleDragLeave(e) {
                e.preventDefault();
                e.stopPropagation();
                dropzone.classList.remove('active');
            }

            function handleDrop(e) {
                e.preventDefault();
                e.stopPropagation();
                dropzone.classList.remove('active');
                
                const files = Array.from(e.dataTransfer.files);
                if (files.length > 0) {
                    processFiles(files);
                }
            }

            function processFiles(files) {
                const validFiles = files.filter(file => file.type.match('image.*'));
                
                if (validFiles.length === 0) {
                    alert('Please select valid image files (JPEG, PNG)');
                    return;
                }

                validFiles.forEach(file => {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        images.push({
                            name: file.name,
                            data: e.target.result
                        });
                        updatePreview();
                    };
                    reader.readAsDataURL(file);
                });
            }

            function updatePreview() {
                if (images.length > 0) {
                    previewSection.classList.remove('hidden');
                    renderImageList();
                } else {
                    previewSection.classList.add('hidden');
                }
            }

            function renderImageList() {
                imageList.innerHTML = '';
                
                images.forEach((image, index) => {
                    const imgElement = document.createElement('div');
                    imgElement.className = 'image-preview relative group rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700';
                    imgElement.draggable = true;
                    imgElement.dataset.index = index;
                    
                    imgElement.innerHTML = `
                        <img src="${image.data}" alt="${image.name}" class="w-full h-32 object-cover">
                        <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                            <button class="delete-btn opacity-0 group-hover:opacity-100 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 transition-opacity duration-300 absolute top-1 right-1">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                            <span class="text-xs text-white bg-black bg-opacity-50 px-2 py-1 rounded absolute bottom-1 left-1 truncate max-w-full">${image.name}</span>
                        </div>
                    `;
                    
                    imageList.appendChild(imgElement);
                    
                    // Add delete button event
                    imgElement.querySelector('.delete-btn').addEventListener('click', (e) => {
                        e.stopPropagation();
                        deleteImage(index);
                    });
                    
                    // Drag and drop for reordering
                    imgElement.addEventListener('dragstart', handleDragStart);
                    imgElement.addEventListener('dragover', handleDragOverItem);
                    imgElement.addEventListener('dragleave', handleDragLeaveItem);
                    imgElement.addEventListener('drop', handleDropItem);
                    imgElement.addEventListener('dragend', handleDragEnd);
                });
            }

            function handleDragStart(e) {
                e.dataTransfer.setData('text/plain', e.target.dataset.index);
                e.target.classList.add('sortable-ghost');
            }

            function handleDragOverItem(e) {
                e.preventDefault();
                e.stopPropagation();
                e.target.classList.add('sortable-ghost');
            }

            function handleDragLeaveItem(e) {
                e.preventDefault();
                e.stopPropagation();
                e.target.classList.remove('sortable-ghost');
            }

            function handleDropItem(e) {
                e.preventDefault();
                e.stopPropagation();
                e.target.classList.remove('sortable-ghost');
                
                const fromIndex = e.dataTransfer.getData('text/plain');
                const toIndex = e.target.closest('.image-preview').dataset.index;
                
                if (fromIndex !== toIndex) {
                    swapImages(parseInt(fromIndex), parseInt(toIndex));
                }
            }

            function handleDragEnd(e) {
                e.target.classList.remove('sortable-ghost');
            }

            function swapImages(fromIndex, toIndex) {
                const temp = images[fromIndex];
                images[fromIndex] = images[toIndex];
                images[toIndex] = temp;
                renderImageList();
            }

            function deleteImage(index) {
                images.splice(index, 1);
                updatePreview();
            }

            function clearAllImages() {
                images = [];
                updatePreview();
            }

            function convertToPDF() {
                if (images.length === 0) {
                    alert('Please add at least one image to convert');
                    return;
                }
                
                convertBtn.disabled = true;
                convertBtn.textContent = 'Converting...';
                
                // Simulate conversion delay (in a real app, this would be the actual PDF generation)
                setTimeout(() => {
                    // In a real implementation, you would use a PDF library here
                    // For this demo, we'll just simulate the PDF generation
                    pdfBlob = new Blob(['Simulated PDF content'], { type: 'application/pdf' });
                    
                    convertBtn.disabled = false;
                    convertBtn.textContent = 'Convert to PDF';
                    previewSection.classList.add('hidden');
                    downloadSection.classList.remove('hidden');
                }, 1500);
            }

            function downloadPDF() {
                if (!pdfBlob) return;
                
                const url = URL.createObjectURL(pdfBlob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'document.pdf';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);

                // Show toast notification
                const toast = document.getElementById('toast');
                toast.classList.remove('hidden');
                setTimeout(() => {
                    toast.classList.add('hidden');
                }, 3000);
            }

            function startNewConversion() {
                pdfBlob = null;
                downloadSection.classList.add('hidden');
                clearAllImages();
            }
        });
    </script>
</body>
</html>
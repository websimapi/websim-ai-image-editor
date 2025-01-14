import React from 'react';

const useGallery = (room) => {
  const [images, setImages] = React.useState([]);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [currentTab, setCurrentTab] = React.useState('recent');
  const [searchTerm, setSearchTerm] = React.useState('');
  const [userFilter, setUserFilter] = React.useState(null);

  const ITEMS_PER_PAGE = 10;

  React.useEffect(() => {
    const loadGallery = async () => {
      const galleryImages = await room.collection('gallery_images').getList();
      setImages(galleryImages);
    };

    loadGallery();
    
    return room.collection('gallery_images').subscribe(images => {
      setImages(images);
    });
  }, [room]);

  const handleTabChange = (tab) => {
    setCurrentTab(tab);
    setCurrentPage(1);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  const handlePageChange = (delta) => {
    const newPage = currentPage + delta;
    const totalPages = Math.ceil(images.length / ITEMS_PER_PAGE);
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleUserFilter = (username) => {
    setUserFilter(username);
    setCurrentPage(1);
  };

  const clearUserFilter = () => {
    setUserFilter(null);
  };

  const filteredImages = () => {
    let filtered = [...images];

    if (userFilter) {
      filtered = filtered.filter(img => {
        const isCreator = img.username === userFilter;
        const hasModifications = img.promptHistory?.some(entry => 
          entry.username === userFilter
        );
        return isCreator || hasModifications;
      });
    } else if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(img => 
        img.prompt.toLowerCase().includes(searchLower) || 
        img.username.toLowerCase().includes(searchLower)
      );
    }

    switch (currentTab) {
      case 'popular':
        filtered.sort((a, b) => (b.views || 0) - (a.views || 0));
        break;
      case 'my':
        filtered = filtered.filter(img => {
          const isOriginalCreator = img.username === room.party.client.username;
          const hasModifications = img.promptHistory?.some(entry => 
            entry.username === room.party.client.username && 
            entry.timestamp !== img.created_at
          );
          return isOriginalCreator || hasModifications;
        });
        break;
      default:
        filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    }

    return filtered;
  };

  const paginatedImages = () => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    return filteredImages().slice(start, end);
  };

  const totalPages = Math.ceil(images.length / ITEMS_PER_PAGE);

  const paginatedAndFilteredImages = paginatedImages();

  const handleImageClick = (id) => {
    // handle image click logic
  };

  const handleImageEdit = (id) => {
    // handle image edit logic
  };

  const handleImageDelete = (id) => {
    // handle image delete logic
  };

  return {
    images: paginatedAndFilteredImages,
    currentPage,
    totalPages,
    currentTab,
    searchTerm,
    userFilter,
    handleTabChange,
    handleSearch,
    handlePageChange,
    handleUserFilter,
    clearUserFilter,
    handleImageClick,
    handleImageEdit,
    handleImageDelete
  };
};

window.useGallery = useGallery;
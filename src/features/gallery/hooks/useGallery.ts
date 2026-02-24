import { useEffect, useState } from "react";
import axios from "axios";
import { GalleryItem, PageLayout } from "../types/types";
import { buildPages } from "../../../utils/buildPages";

const API =
  "https://dev.iamalive.app/api/destinations/experience/learn-horse-riding-andtrot-down-a-private-forest-trail?fields=gallery";

export const useGallery = () => {
  const [pages, setPages] = useState<PageLayout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await axios.get(API);
        const gallery: GalleryItem[] = res.data?.data?.gallery ?? [];
        const built = buildPages(gallery, { lookahead: 12 });
        setPages(built);
      } catch (e) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  return { pages, loading, error };
};
/** Single photo preview shown on the Photos page (grid above "Open gallery") */
export interface PhotoPreview {
  id: string;
  /** Image path under public/ (e.g. "/photos/1.jpg") or full URL */
  src: string;
  /** Alt text for accessibility */
  alt?: string;
}

/** Preview images for the Photos page. Add your own in public/photos/ and reference as "/photos/filename.jpg" */
export const photoPreviews: PhotoPreview[] = [
  { id: "0", src: "/photos/valley-overlook.png", alt: "Overlooking a green valley and mountains from a hillside" },
  { id: "1", src: "/photos/paris-eiffel.png", alt: "Paris at night with the Eiffel Tower" },
  { id: "2", src: "/photos/amalfi-coast.png", alt: "Group on a boat with the Amalfi Coast in the background" },
  { id: "3", src: "/photos/mediterranean-town.png", alt: "Mediterranean coastal town overlooking the sea" },
  { id: "4", src: "/photos/milan-duomo.png", alt: "Piazza del Duomo and Galleria Vittorio Emanuele II in Milan" },
  { id: "5", src: "/photos/parthenon.png", alt: "The Parthenon in Athens" },
];

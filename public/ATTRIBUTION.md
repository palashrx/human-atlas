# Anatomy data attribution

BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International.

- License: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html (updated 2025-02-27)
- Dataset: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html
- License terms: https://creativecommons.org/licenses/by/4.0/
- Source geometry: `isa_BP3D_4.0_obj_99.zip`, BodyParts3D 4.0.
- English names and relationships: IS-A and PART-OF concept, element, and inclusion tables from the same archive.
- Publication: Mitsuhashi et al. (2009), BodyParts3D: 3D structure database for anatomical concepts. https://doi.org/10.1093/nar/gkn613

Adaptations: axes and units converted from millimeters/Z-up to meters/Y-up; translated to rest at the stage; geometry simplified using meshoptimizer with 0.2% relative error limit per structure; normals quantized to signed 16-bit; packed into binary chunks; curated display system groupings and colors. The source contains 2,234 individual OBJ meshes; all remain represented. The combined hierarchy contains 3,432 named FMA concepts, which may reference multiple meshes. Original source identity is preserved in the manifest.

Source OBJ comments mention an older CC BY-SA 2.1 Japan license. The official current database license linked above supersedes that legacy text and explicitly permits redistribution and adaptation under CC BY 4.0.

BodyParts3D represents an adult male reference anatomy based on TARO MRI and anatomical illustration refinements. It is not a complete model of every possible human anatomical structure or variation. This interface is educational and is not a clinical tool.

## Historical assets (not included in the current release)

Earlier repository revisions included female reference anatomy: Kristen Browne and Heidi Schlehlein, Human Reference Atlas / HuBMAP, *3D Reference Organ Set for Female v1.5* (2023). CC BY 4.0. Geometry adapted for this viewer.

- Source DOI: https://doi.org/10.48539/HBM352.BTSQ.586
- Dataset: https://lod.humanatlas.io/ref-organ/united-female/v1.5
- Original GLB: https://cdn.humanatlas.io/digital-objects/ref-organ/united-female/v1.5/assets/3d-vh-f-united.glb
- License: https://creativecommons.org/licenses/by/4.0/

Adaptations: translated native meter/Y-up coordinates onto the stage, coincident vertices welded and source normals averaged, geometry simplified with a 0.2% per-structure relative error bound, and normals quantized. Colors and display systems are curated for this interface. All 888 source meshes are represented, with 1,073 source nodes available as selectable individual or compound concepts.

This is a reference assembly with whole-body surface and selected organs, including female reproductive anatomy. Its skeleton and muscle coverage is partial. It is not a complete model of every human structure or a single-person scan. Eight placenta/umbilical structures are classified under Pregnancy reference and hidden by default.

## Study tools

- Supplemental anatomical explanations: original summaries informed by OpenStax, *Anatomy and Physiology 2e* (CC BY 4.0), indicated individually on study sheets. https://openstax.org/details/books/anatomy-and-physiology-2e
- Historical illustrations: Henry Gray, *Anatomy of the Human Body*, 20th US edition, 1918; public-domain plates via Wikimedia Commons. The plate gallery links to each original file page and credits the source.
- BD Chaurasia, 10th edition: no page images were provided for this update. No BDC page reference or verification is asserted.
- Surface pins are user-created annotations on real mesh geometry; their anatomical identity is not verified. Muscle relationships link source-matched bones, not spatial attachment footprints. Sections clip surface geometry only, not medical images.

Display-group audit: obvious inherited category mistakes for tibialis anterior/posterior, levator scapulae, subscapularis, intervertebral disks, cartilage, iliotibial tract and oral dental/gingival labels are corrected at load time. Original labels, identifiers and geometry are retained. The full group assignment still requires anatomical review.

## Z-Anatomy surface landmark module
Z-Anatomy — The libre 3D atlas of anatomy, Kousaku Okubo & Gauthier Kervyn (CC BY-SA 4.0, pre-2027 release); BodyParts3D, Database Center for Life Science (CC BY 4.0). Source: https://www.z-anatomy.com/ . Original license: /landmarks/Z-ANATOMY-LICENSE.txt . The four GLB bone exports, index.json, surface annotations and source-specific viewer (app/landmark-viewer.tsx) are made available under CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/ . The source repository is public at https://github.com/palashrx/human-atlas . Adaptation: exported source positions and triangles into GLB without changing geometry; selected the source pointer endpoint with confirmed surface deviation at most 2 mm; omitted unconfirmed endpoints. Coordinates are in the Z-Anatomy export frame, not the separate BodyParts3D full-body frame. The 45 source labels are not verified against BD Chaurasia.

Selected Z-Anatomy source landmark details also link nine named muscle attachment relationships from OpenStax Anatomy & Physiology 2e, chapter 11.5 (CC BY 4.0); these identify a landmark relationship, not a measured attachment footprint or BDC verification.

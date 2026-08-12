# PRODUCTION PRODUCT IMPORT RULES

Every product import/addition MUST strictly adhere to the following workflow:

1. **Import Source Isolation**: Local source folders (e.g. `C:\Users\cinar\Downloads\...`) are ONLY import sources. The production website MUST NEVER depend on local desktop/download directories.
2. **Source Image Verification**: Verify that source image exists before copying.
3. **Copy to Relative Directory**: Copy image files into the project's relative image directory (`images/urunler/`).
4. **Target Image Verification**: Verify that the copied image exists in the project folder.
5. **Relative Paths Only**: Use ONLY relative paths (e.g., `images/urunler/...`) in `PRODUCTS` objects in `app.js`. Never write absolute Windows paths into code.
6. **Main & Gallery Path Check**: Verify that `image` and all `gallery` array paths exist on disk.
7. **Syntax Validation**: Run `node --check app.js` to ensure zero syntax errors.
8. **Codebase Path Audit**: Search the codebase for `C:\Users\` to ensure zero hardcoded absolute Windows paths exist.
9. **Strict Completion Criteria**: Never claim a product was added successfully unless all image files exist on disk and `node --check app.js` passes.
10. **Audit Report**: Always provide the completion report:
    - Product ID
    - Image path
    - Gallery paths
    - Whether every image exists
    - Whether `app.js` syntax check passed
    - Whether any absolute Windows paths remain

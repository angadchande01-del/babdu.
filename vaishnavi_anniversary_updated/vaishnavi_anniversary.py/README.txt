VAISHNAVI ANNIVERSARY WEBSITE

1. Extract this ZIP folder.
2. Open the extracted "vaishnavi_anniversary" folder in VS Code.
3. Open Terminal > New Terminal.
4. Run:
      py -m pip install -r requirements.txt
      py app.py
5. Open Chrome and visit:
      http://127.0.0.1:5000

ADDING YOUR PHOTOS
- Put your five photos inside: static/photos/
- Rename them exactly:
      photo1.jpg
      photo2.jpg
      photo3.jpg
      photo4.jpg
      photo5.jpg
- If your images are .jpeg or .png, either convert/rename them to .jpg
  or update the image extension in templates/index.html.
- The gallery uses object-fit: cover to keep images neatly framed.
  Adjust the image position with CSS object-position if needed.

CUSTOMISING
- Edit the anniversary date and wording in templates/index.html.
- Change the memory captions in the Jinja list in index.html.
- This starter project does not include your personal photos or music.

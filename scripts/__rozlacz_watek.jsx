
function breakThread(secondFrame, firstFrame){
	var theStory, storyPrefs, firstPoint, lastPoint, textToCut, tempFrame;
	theStory = secondFrame.parentStory;
	// If the next text frame is empty because there's no more text in the story, or, indeed, if there is no text in the entire story, simply break the link between the two frames and return.
	if (theStory.characters.length == 0 || theStory.characters[-1] == firstFrame.characters[-1]){
		firstFrame.nextTextFrame = null;
		return;
	}
	storyPrefs = theStory.storyPreferences.properties;
	firstPoint = secondFrame.insertionPoints[0];
	lastPoint = theStory.insertionPoints[-1];
	textToCut = theStory.texts[0].insertionPoints.itemByRange(firstPoint, lastPoint);
	tempFrame = document.textFrames.add();
	textToCut.move(LocationOptions.atBeginning, tempFrame);
	firstFrame.nextTextFrame = null;
	// Now that the first frame is the last frame in its story, we can remove any final returns or column-break characters at the end of the last paragraph.
	if (firstFrame.parentStory.characters.length > 0){
		if (firstFrame.parentStory.characters[-1].contents == "\r" || firstFrame.parentStory.characters[-1].contents == SpecialCharacters.COLUMN_BREAK){
			firstFrame.parentStory.characters[-1].contents = "";
		}
	}
	tempFrame.nextTextFrame = secondFrame;
	tempFrame.remove();
	firstFrame.parentStory.storyPreferences.properties = storyPrefs;
	secondFrame.parentStory.storyPreferences.properties = storyPrefs;
}


function run(){
    allFrames = app.selection[0].parentStory.textContainers;
            gFrameCounter = allFrames.length - 1;
            for (i = gFrameCounter - 1; i >= 0; i--){
                breakThread(allFrames[i + 1], allFrames[i]);
            }
            return;
}

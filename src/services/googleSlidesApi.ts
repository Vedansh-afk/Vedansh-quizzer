import type { ChapterData, GoogleSlideRecord } from '../types';

const SLIDES_BASE = 'https://slides.googleapis.com/v1/presentations';

function makeId(prefix: string, idx: number) {
  return `${prefix}_${Date.now()}_${idx}`.replace(/[^a-zA-Z0-9_]/g, '_');
}

export async function exportChapterToGoogleSlides(
  accessToken: string,
  chapter: ChapterData,
  subjectName: string
): Promise<GoogleSlideRecord> {
  const deckTitle = `${subjectName} Ch ${chapter.chapterNumber}: ${chapter.title} — vedansh quizzerr`;

  const createRes = await fetch(SLIDES_BASE, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title: deckTitle }),
  });

  if (createRes.status === 401) {
    throw new Error('UNAUTHORIZED');
  }
  if (!createRes.ok) {
    const errText = await createRes.text();
    throw new Error(`Could not create presentation (${createRes.status}): ${errText.slice(0, 160)}`);
  }

  const presentation = (await createRes.json()) as {
    presentationId: string;
    slides?: Array<{ objectId: string }>;
  };

  const presentationId = presentation.presentationId;
  const requests: Record<string, unknown>[] = [];

  // Delete default blank starter slide if present so our formatted deck stays clean
  const firstSlideId = presentation.slides?.[0]?.objectId;

  // Title slide
  const coverId = makeId('cover', 0);
  const coverTitleBox = makeId('ct', 0);
  const coverSubBox = makeId('cs', 0);

  requests.push({
    createSlide: {
      objectId: coverId,
      insertionIndex: 0,
      slideLayoutReference: { predefinedLayout: 'BLANK' },
    },
  });
  requests.push({
    updatePageProperties: {
      objectId: coverId,
      pageProperties: {
        pageBackgroundFill: {
          solidFill: { color: { rgbColor: { red: 0.94, green: 0.97, blue: 1.0 } } },
        },
      },
      fields: 'pageBackgroundFill.solidFill.color',
    },
  });
  requests.push({
    createShape: {
      objectId: coverTitleBox,
      shapeType: 'TEXT_BOX',
      elementProperties: {
        pageObjectId: coverId,
        size: {
          width: { magnitude: 620, unit: 'PT' },
          height: { magnitude: 110, unit: 'PT' },
        },
        transform: { scaleX: 1, scaleY: 1, translateX: 50, translateY: 115, unit: 'PT' },
      },
    },
  });
  requests.push({
    insertText: {
      objectId: coverTitleBox,
      text: `${subjectName} · Chapter ${chapter.chapterNumber}\n${chapter.title}`,
    },
  });
  requests.push({
    updateTextStyle: {
      objectId: coverTitleBox,
      textRange: { type: 'ALL' },
      style: {
        fontSize: { magnitude: 26, unit: 'PT' },
        bold: true,
        foregroundColor: { opaqueColor: { rgbColor: { red: 0.06, green: 0.09, blue: 0.16 } } },
      },
      fields: 'fontSize,bold,foregroundColor',
    },
  });
  requests.push({
    createShape: {
      objectId: coverSubBox,
      shapeType: 'TEXT_BOX',
      elementProperties: {
        pageObjectId: coverId,
        size: {
          width: { magnitude: 600, unit: 'PT' },
          height: { magnitude: 60, unit: 'PT' },
        },
        transform: { scaleX: 1, scaleY: 1, translateX: 50, translateY: 235, unit: 'PT' },
      },
    },
  });
  requests.push({
    insertText: {
      objectId: coverSubBox,
      text: `${chapter.shortDesc}\nStudy Deck created with vedansh quizzerr (NCERT Class 7)`,
    },
  });
  requests.push({
    updateTextStyle: {
      objectId: coverSubBox,
      textRange: { type: 'ALL' },
      style: {
        fontSize: { magnitude: 14, unit: 'PT' },
        foregroundColor: { opaqueColor: { rgbColor: { red: 0.28, green: 0.33, blue: 0.41 } } },
      },
      fields: 'fontSize,foregroundColor',
    },
  });

  // Content slides
  chapter.slides.forEach((slide, i) => {
    const slideId = makeId('s', i + 1);
    const titleId = makeId('t', i + 1);
    const bodyId = makeId('b', i + 1);
    const tipId = makeId('k', i + 1);

    requests.push({
      createSlide: {
        objectId: slideId,
        insertionIndex: i + 1,
        slideLayoutReference: { predefinedLayout: 'BLANK' },
      },
    });
    requests.push({
      createShape: {
        objectId: titleId,
        shapeType: 'TEXT_BOX',
        elementProperties: {
          pageObjectId: slideId,
          size: { width: { magnitude: 620, unit: 'PT' }, height: { magnitude: 48, unit: 'PT' } },
          transform: { scaleX: 1, scaleY: 1, translateX: 48, translateY: 36, unit: 'PT' },
        },
      },
    });
    requests.push({
      insertText: { objectId: titleId, text: `${i + 1}. ${slide.title}` },
    });
    requests.push({
      updateTextStyle: {
        objectId: titleId,
        textRange: { type: 'ALL' },
        style: {
          fontSize: { magnitude: 22, unit: 'PT' },
          bold: true,
          foregroundColor: { opaqueColor: { rgbColor: { red: 0.01, green: 0.52, blue: 0.78 } } },
        },
        fields: 'fontSize,bold,foregroundColor',
      },
    });

    const bulletText = slide.bullets.map((b) => `• ${b}`).join('\n\n');
    requests.push({
      createShape: {
        objectId: bodyId,
        shapeType: 'TEXT_BOX',
        elementProperties: {
          pageObjectId: slideId,
          size: { width: { magnitude: 620, unit: 'PT' }, height: { magnitude: 190, unit: 'PT' } },
          transform: { scaleX: 1, scaleY: 1, translateX: 48, translateY: 102, unit: 'PT' },
        },
      },
    });
    requests.push({ insertText: { objectId: bodyId, text: bulletText } });
    requests.push({
      updateTextStyle: {
        objectId: bodyId,
        textRange: { type: 'ALL' },
        style: {
          fontSize: { magnitude: 16, unit: 'PT' },
          foregroundColor: { opaqueColor: { rgbColor: { red: 0.12, green: 0.16, blue: 0.23 } } },
        },
        fields: 'fontSize,foregroundColor',
      },
    });

    requests.push({
      createShape: {
        objectId: tipId,
        shapeType: 'ROUND_RECTANGLE',
        elementProperties: {
          pageObjectId: slideId,
          size: { width: { magnitude: 620, unit: 'PT' }, height: { magnitude: 46, unit: 'PT' } },
          transform: { scaleX: 1, scaleY: 1, translateX: 48, translateY: 312, unit: 'PT' },
        },
      },
    });
    requests.push({
      updateShapeProperties: {
        objectId: tipId,
        shapeProperties: {
          shapeBackgroundFill: {
            solidFill: { color: { rgbColor: { red: 0.93, green: 0.97, blue: 1.0 } } },
          },
          outline: { propertyState: 'NOT_RENDERED' },
        },
        fields: 'shapeBackgroundFill.solidFill.color,outline.propertyState',
      },
    });
    requests.push({
      insertText: { objectId: tipId, text: `Key Takeaway: ${slide.keyTakeaway}` },
    });
    requests.push({
      updateTextStyle: {
        objectId: tipId,
        textRange: { type: 'ALL' },
        style: {
          fontSize: { magnitude: 13, unit: 'PT' },
          bold: true,
          foregroundColor: { opaqueColor: { rgbColor: { red: 0.06, green: 0.25, blue: 0.45 } } },
        },
        fields: 'fontSize,bold,foregroundColor',
      },
    });
  });

  if (firstSlideId) {
    requests.push({ deleteObject: { objectId: firstSlideId } });
  }

  const batchRes = await fetch(`${SLIDES_BASE}/${presentationId}:batchUpdate`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ requests }),
  });

  if (batchRes.status === 401) {
    throw new Error('UNAUTHORIZED');
  }
  if (!batchRes.ok) {
    const errText = await batchRes.text();
    throw new Error(`Slide formatting failed (${batchRes.status}): ${errText.slice(0, 160)}`);
  }

  return {
    presentationId,
    title: deckTitle,
    chapterId: chapter.id,
    url: `https://docs.google.com/presentation/d/${presentationId}/edit`,
    createdAt: new Date().toISOString(),
  };
}

export async function fetchPresentationSummary(
  accessToken: string,
  presentationId: string
): Promise<{ title: string; slideCount: number }> {
  const res = await fetch(`${SLIDES_BASE}/${presentationId}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (res.status === 401) {
    throw new Error('UNAUTHORIZED');
  }
  if (!res.ok) {
    throw new Error(`Unable to read presentation (${res.status})`);
  }
  const data = (await res.json()) as { title?: string; slides?: unknown[] };
  return {
    title: data.title ?? 'Untitled Deck',
    slideCount: Array.isArray(data.slides) ? data.slides.length : 0,
  };
}

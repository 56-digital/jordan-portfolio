import { defineArrayMember, defineField, defineType } from 'sanity';

export default defineType({
  name: 'caseStudySlide',
  title: 'Case Study Slide',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string'
    }),
    defineField({
      name: 'richText',
      title: 'Body Text',
      description: 'Supports headings, bold/italic, bullet lists, links and inline logos.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading', value: 'h3' },
            { title: 'Subheading', value: 'h4' }
          ],
          lists: [{ title: 'Bullet', value: 'bullet' }],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' }
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  {
                    name: 'href',
                    type: 'url',
                    title: 'URL',
                    validation: (Rule) => Rule.uri({ scheme: ['http', 'https', 'mailto'] })
                  }
                ]
              },
              {
                name: 'portfolioReference',
                type: 'object',
                title: 'Logo',
                description: 'Shows the logo in place of the highlighted text, linked to the logo card URL.',
                fields: [
                  {
                    name: 'reference',
                    title: 'Logo Card',
                    type: 'reference',
                    to: [{ type: 'logoCard' }],
                    validation: (Rule) => Rule.required()
                  }
                ]
              }
            ]
          }
        })
      ]
    }),
    defineField({
      name: 'mediaPath',
      title: 'Media Path',
      description: 'Fallback only. Relative path in /public (for example media/example.jpg).',
      type: 'string'
    }),
    defineField({
      name: 'mediaFile',
      title: 'Uploaded Media',
      description: 'Primary source. Upload image/video here.',
      type: 'file',
      options: {
        accept: 'image/*,video/*'
      }
    }),
    defineField({
      name: 'gallery',
      title: 'Gallery',
      description: 'Optional. Extra images or videos shown side by side in a grid under the main media. Good for vertical TikToks and Reels. Videos autoplay muted on loop.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'file',
          options: {
            accept: 'image/*,video/*'
          }
        })
      ]
    }),
    defineField({
      name: 'showVideoControls',
      title: 'Show Video Controls',
      description: 'Only applies when the media above is a video. When off, the video autoplays muted on loop with just a mute toggle. When on, it shows the native play/pause/volume/seek controls and does not autoplay.',
      type: 'boolean',
      initialValue: false
    })
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'mediaPath'
    },
    prepare(selection) {
      return {
        title: selection.title || 'Untitled slide',
        subtitle: selection.subtitle || 'No media path'
      };
    }
  }
});

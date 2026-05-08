# Patch jekyll-socials to support relative image paths for custom social icons.
# This fixes the existing gem bug where a local image path like /assets/img/icon.png
# could not be handled because `relative_url` was referenced inside Ruby string interpolation.

module Jekyll
  class SocialLinksTag < Liquid::Tag
    def render(context)
      site = context.registers[:site]
      socials = site.data['socials'] || []
      socials.map { |social| render_social(site, social) }.join(' ')
    end

    private

    def render_social(site, social)
      icon = SOCIAL_ICONS[social[0]]
      url_template = SOCIAL_URLS[social[0]]

      if icon && url_template
        if social[1].is_a?(Hash) && social[1]['logo']
          render_with_custom_logo(site, social, url_template)
        else
          render_builtin_social(social, icon, url_template, site)
        end
      elsif social[1].is_a?(Hash) && social[1]['logo']
        render_custom_social(site, social[1])
      else
        ''
      end
    end

    def render_builtin_social(social, icon, url_template, site)
      url = if social[0] == 'academia_edu'
              url_template % [social[1]['organization'], social[1]['username']]
            elsif social[0] == 'cv_pdf'
              social_value = social[1]['value'] || social[1][social[0]]
              build_cv_url(site, social_value)
            elsif social[0] == 'rss_icon'
              baseurl = site.baseurl.to_s.empty? ? '' : site.baseurl
              url_template % (baseurl + '/feed.xml')
            else
              url_template % social[1]
            end

      "<a href='#{url}' title='#{social[0].gsub('_', ' ').capitalize}'>#{icon}</a>"
    end

    def render_with_custom_logo(site, social, url_template)
      attrs = social[1]
      logo_value = attrs['logo']
      title = attrs['title'] || social[0].gsub('_', ' ').capitalize
      url = attrs['url'] || '#'

      if image_asset?(logo_value)
        logo_src = image_url(site, logo_value)
        if svg_asset?(logo_value)
          img_code = "<svg><image xlink:href='#{logo_src}' /></svg>"
        else
          img_code = "<img src='#{logo_src}' alt='#{title}'>"
        end
        "<a href='#{url}' title='#{title}'>#{img_code}</a>"
      else
        icon_html = "<i class='#{logo_value}'></i>"
        "<a href='#{url}' title='#{title}'>#{icon_html}</a>"
      end
    end

    def render_custom_social(site, attrs)
      logo_value = attrs['logo']
      title = attrs['title'] || ''
      url = attrs['url'] || '#'

      if image_asset?(logo_value)
        logo_src = image_url(site, logo_value)
        if svg_asset?(logo_value)
          img_code = "<svg><image xlink:href='#{logo_src}' /></svg>"
        else
          img_code = "<img src='#{logo_src}' alt='#{title}'>"
        end
        "<a href='#{url}' title='#{title}'>#{img_code}</a>"
      else
        icon_html = "<i class='#{logo_value}'></i>"
        "<a href='#{url}' title='#{title}'>#{icon_html}</a>"
      end
    end

    def build_cv_url(site, value)
      return '' if value.nil? || value == ''

      if value =~ %r{://}
        value
      else
        baseurl = site.baseurl.to_s.empty? ? '' : site.baseurl
        baseurl + value
      end
    end

    def image_asset?(value)
      return false unless value.is_a?(String)
      %w[png jpg jpeg gif webp svg].include?(value.split('.').last.downcase)
    end

    def svg_asset?(value)
      return value.split('.').last.downcase == 'svg'
    end

    def image_url(site, value)
      return value if value.include?('://')
      return value if value.start_with?('/')
      baseurl = site.baseurl.to_s
      baseurl = '' if baseurl == '/'
      path = value.start_with?('/') ? value : "/#{value}"
      "#{baseurl}#{path}"
    end
  end
end

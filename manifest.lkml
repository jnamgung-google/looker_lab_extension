project_name: "looker_lab_companion"

application: looker_lab_companion {
  label: "Looker Lab Companion"
  # For production deployment, upload dist/bundle.js into your LookML project root:
  file: "bundle.js"
  # For local Looker dev testing, comment out `file` above and uncomment `url` below:
  # url: "https://localhost:8080/bundle.js"

  entitlements: {
    local_storage: yes
    navigation: yes
    new_window: yes
    new_window_external_urls: [
      "https://cloud.google.com/*",
      "https://www.youtube.com/*",
      "https://youtu.be/*",
      "https://www.cloudskillsboost.google/*"
    ]
    use_form_submit: no
    use_embeds: yes
    use_iframes: no
    core_api_methods: [
      "me",
      "session",
      "all_connections",
      "all_lookml_models",
      "lookml_model_explore",
      "all_dashboards",
      "search_dashboards",
      "all_boards",
      "all_projects",
      "all_git_branches",
      "validate_project",
      "all_roles",
      "all_user_attributes",
      "folder_looks",
      "folder_dashboards"
    ]
  }
}

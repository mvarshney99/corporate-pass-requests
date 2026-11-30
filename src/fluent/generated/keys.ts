import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '01c8c5511fad4dc4a35602602741377b'
                    }
                    cpr_app_category: {
                        table: 'sys_app_category'
                        id: '9aef8635eb804a71bad1834bc2ef66aa'
                    }
                    cpr_app_menu: {
                        table: 'sys_app_application'
                        id: 'da7192c16ecd459a895647ad82abd0f9'
                    }
                    cpr_atf_change_terminate_flow: {
                        table: 'sys_atf_test'
                        id: '894b0470346e4392b1d5440828e36813'
                    }
                    cpr_atf_invalid_fin_nric: {
                        table: 'sys_atf_test'
                        id: 'af0efd2695f14515a3c1df39ca273c65'
                    }
                    cpr_atf_new_request_flow: {
                        table: 'sys_atf_test'
                        id: 'a80683f25eff47e588b05fbc749c85e5'
                    }
                    cpr_atf_step_close_change_task: {
                        table: 'sys_atf_step'
                        id: '116313775d71466e963d260a6706b423'
                    }
                    cpr_atf_step_close_new_task: {
                        table: 'sys_atf_step'
                        id: 'e3e37f9b8ec14a8c9ece26a51c59342d'
                    }
                    cpr_atf_step_close_term_task: {
                        table: 'sys_atf_step'
                        id: '127a9d9dbd13458da6db6ab42406a60b'
                    }
                    cpr_atf_step_insert_change_req: {
                        table: 'sys_atf_step'
                        id: 'cc709e044e8a4e4b85799923bac7e843'
                    }
                    cpr_atf_step_insert_change_task: {
                        table: 'sys_atf_step'
                        id: 'a5775287ff9645cea1903dcb9d7ffcb9'
                    }
                    cpr_atf_step_insert_invalid: {
                        table: 'sys_atf_step'
                        id: 'db23dc8d3adb422c99fbeceb1d852f2d'
                    }
                    cpr_atf_step_insert_new_req: {
                        table: 'sys_atf_step'
                        id: 'b255c81251074974a2734fafc8994424'
                    }
                    cpr_atf_step_insert_new_task: {
                        table: 'sys_atf_step'
                        id: '146fceade5f645a784c7cbee5e227cbd'
                    }
                    cpr_atf_step_insert_term_req: {
                        table: 'sys_atf_step'
                        id: '6c6a621a1ff54c6693e86cf1af7d6d98'
                    }
                    cpr_atf_step_insert_term_task: {
                        table: 'sys_atf_step'
                        id: 'bce4eaf41a80483e9cc8489de2d08bb8'
                    }
                    cpr_atf_step_user_ct: {
                        table: 'sys_atf_step'
                        id: '834a016f5417479abe8501e689ed4927'
                    }
                    cpr_atf_step_user_invalid: {
                        table: 'sys_atf_step'
                        id: 'c2eefaee813e453395b30a308c012a15'
                    }
                    cpr_atf_step_user_staff: {
                        table: 'sys_atf_step'
                        id: '262e5960846f4998979558941ac0311f'
                    }
                    cpr_atf_step_validate_change_parent: {
                        table: 'sys_atf_step'
                        id: 'b08326f29d9e40e493be94f50333e204'
                    }
                    cpr_atf_step_validate_fin_norm: {
                        table: 'sys_atf_step'
                        id: 'c8ffff29e5324629972ef4279d14246c'
                    }
                    cpr_atf_step_validate_new_parent: {
                        table: 'sys_atf_step'
                        id: '420d10ef203149658f09764ef0f3c077'
                    }
                    cpr_atf_step_validate_task_active: {
                        table: 'sys_atf_step'
                        id: 'e3293f2b6f35468cbc78a1ed0606833b'
                    }
                    cpr_atf_step_validate_term_parent: {
                        table: 'sys_atf_step'
                        id: '63e42867a7c14e36a499c07fe4a3f70a'
                    }
                    cpr_atf_suite_regression: {
                        table: 'sys_atf_test_suite'
                        id: '5bb297133c0b42d585432b8f692d98a9'
                    }
                    cpr_br_stamp_doc_verification: {
                        table: 'sys_script'
                        id: '2d21b96f48a446aa89a894ec3e373b06'
                    }
                    cpr_br_sync_parent_on_task_complete: {
                        table: 'sys_script'
                        id: '847019b622fe4affb63c98bf2140069e'
                    }
                    cpr_br_task_defaults: {
                        table: 'sys_script'
                        id: '00f1e10edfc0408b80ea9cc902e5362c'
                    }
                    cpr_br_task_sync_active: {
                        table: 'sys_script'
                        id: 'fc398f0bff8e4545bca53571a9677bc2'
                    }
                    cpr_br_validate_request: {
                        table: 'sys_script'
                        id: '434e0aa2a79c441b82b63d94b3b217f7'
                    }
                    cpr_dash_tab_audit: {
                        table: 'par_dashboard_tab'
                        id: '9f73c3edc915489f86f8600fc1830aae'
                    }
                    cpr_dash_tab_operations: {
                        table: 'par_dashboard_tab'
                        id: 'dbe6a92e6c7e4d41ad1eb51bb6961ac4'
                    }
                    cpr_dashboard_main: {
                        table: 'par_dashboard'
                        id: '17dbcbc444e348edbfd54bfd28fc5e15'
                    }
                    cpr_doc_create_acl: {
                        table: 'sys_security_acl'
                        id: '1291c66924ba4c9bacef8ab698dcb841'
                    }
                    cpr_doc_delete_acl: {
                        table: 'sys_security_acl'
                        id: 'c99ed73489884e30abde6c3740dc9921'
                    }
                    cpr_doc_read_owner_acl: {
                        table: 'sys_security_acl'
                        id: 'a1b519a6070d46ccbc477fecfea478c4'
                    }
                    cpr_doc_read_staff_acl: {
                        table: 'sys_security_acl'
                        id: '7f0e2454b0da4abc9de2711016b8458e'
                    }
                    cpr_doc_write_acl: {
                        table: 'sys_security_acl'
                        id: '9e60962fb3e04ab28669e33748bfd573'
                    }
                    cpr_flow_approval_fulfillment: {
                        table: 'sys_hub_flow'
                        id: '7a1dc62276814563a6c90a802d224a42'
                    }
                    cpr_flow_ask_approval: {
                        table: 'sys_hub_action_instance_v2'
                        id: '5db7dcbcd8f94dc99f09a7c4dc9f12df'
                    }
                    cpr_flow_create_child_task: {
                        table: 'sys_hub_action_instance_v2'
                        id: '40ed351b9c1447aebaeca4eebc4bd97f'
                    }
                    cpr_flow_else_rejected: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'cd8d97bae76a40f5b8c9d98212b35aef'
                    }
                    cpr_flow_if_approved: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '124c0841c9b04b26869a7ffd4f555ff1'
                    }
                    cpr_flow_lookup_approver_grp: {
                        table: 'sys_hub_action_instance_v2'
                        id: '97b8b0ab410e4f59b91e955be9fc610b'
                    }
                    cpr_flow_lookup_fulfill_grp: {
                        table: 'sys_hub_action_instance_v2'
                        id: '327df710e8ee45159b1be527168f143f'
                    }
                    cpr_flow_set_in_fulfillment: {
                        table: 'sys_hub_action_instance_v2'
                        id: '2c3c4e8327a74518b6eff5d1e71b2a3a'
                    }
                    cpr_flow_set_rejected: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'b736beb646874904a25e4c18895dd7ed'
                    }
                    cpr_flow_trigger_awaiting_approval: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: 'b391c7b33e1d4151ab9d7fff6f9df314'
                    }
                    cpr_group_admin: {
                        table: 'sys_user_group'
                        id: '81819889c10043c297b40de129eca7ad'
                    }
                    cpr_group_approvers: {
                        table: 'sys_user_group'
                        id: '0d2d4b6f26eb4174b40c6d5e8cfdc2e8'
                    }
                    cpr_group_fulfillment: {
                        table: 'sys_user_group'
                        id: '2581076634d04561b3e2db28d04571c6'
                    }
                    cpr_group_role_admin: {
                        table: 'sys_group_has_role'
                        id: '307b0c761cea4876950516ef5cc40ecd'
                    }
                    cpr_group_role_approver: {
                        table: 'sys_group_has_role'
                        id: '0e9a349ea0ee45c4b49580c29156b0bc'
                    }
                    cpr_group_role_fulfiller: {
                        table: 'sys_group_has_role'
                        id: 'a27764a1ca564849a049c456e8f19f78'
                    }
                    cpr_inbound_user_activation: {
                        table: 'sysevent_in_email_action'
                        id: '9b94d86c54954b8bbfb2b23e3bf414d2'
                    }
                    cpr_mod_all_requests: {
                        table: 'sys_app_module'
                        id: '13ec46769b0b4195a529a45f2291aa2b'
                    }
                    cpr_mod_awaiting_approval: {
                        table: 'sys_app_module'
                        id: 'c55e5a2474444bd98fe7faa0d4a0250d'
                    }
                    cpr_mod_create_request: {
                        table: 'sys_app_module'
                        id: 'bbec898c8752427d9d8ec4b1318cb334'
                    }
                    cpr_mod_dashboard: {
                        table: 'sys_app_module'
                        id: '1a6bd31a0a8a4c21ad4d46d1fe428725'
                    }
                    cpr_mod_documents: {
                        table: 'sys_app_module'
                        id: 'def93939d83340048c2a36e236dfec8b'
                    }
                    cpr_mod_open_tasks: {
                        table: 'sys_app_module'
                        id: '7a0adb4d822042d98a6f095a726ebcfb'
                    }
                    cpr_mod_pending_role_assignment: {
                        table: 'sys_app_module'
                        id: '8fb6b19b4b334e499359a1a7ca65fc26'
                    }
                    cpr_notif_awaiting_activation: {
                        table: 'sysevent_email_action'
                        id: 'c90dc150533049fea4a3887f0c9a9c74'
                    }
                    cpr_notif_awaiting_approval: {
                        table: 'sysevent_email_action'
                        id: '81bbb75be4e541dcb5330081d22f31ab'
                    }
                    cpr_notif_completed: {
                        table: 'sysevent_email_action'
                        id: '309ab037ed4244dcaf9d5ad1ab205533'
                    }
                    cpr_notif_pending_role_assignment: {
                        table: 'sysevent_email_action'
                        id: 'b108d1f60e5349eb8109be3f6173d4c2'
                    }
                    cpr_notif_rejected: {
                        table: 'sysevent_email_action'
                        id: 'd2e4731d54fc448483b55e0a45b154a0'
                    }
                    cpr_notif_task_assigned: {
                        table: 'sysevent_email_action'
                        id: '6ffec5b8537141e6a1b2198d948f297a'
                    }
                    cpr_rel_approvals: {
                        table: 'sys_ui_related_list_entry'
                        id: '5478786e53e44db9917b2a40e93e80a0'
                    }
                    cpr_rel_documents: {
                        table: 'sys_ui_related_list_entry'
                        id: 'c000e5d1f3c142c29b56f968be552ab3'
                    }
                    cpr_rel_slas: {
                        table: 'sys_ui_related_list_entry'
                        id: '41b3859130454d108d4ae96353d5e165'
                    }
                    cpr_rel_tasks: {
                        table: 'sys_ui_related_list_entry'
                        id: '7568de3468f34baea493ef4fa560a235'
                    }
                    cpr_req_create_acl: {
                        table: 'sys_security_acl'
                        id: '0508a010a028481ea3131da640849bbb'
                    }
                    cpr_req_delete_admin_acl: {
                        table: 'sys_security_acl'
                        id: 'f4836a8b85084dad9355c12b5dbb1127'
                    }
                    cpr_req_fin_nric_read_owner_acl: {
                        table: 'sys_security_acl'
                        id: '670bf6726b644865813b99af4d8caea7'
                    }
                    cpr_req_fin_nric_read_staff_acl: {
                        table: 'sys_security_acl'
                        id: 'a844a0b5624f48f088738633c0b49270'
                    }
                    cpr_req_fin_nric_write_admin_acl: {
                        table: 'sys_security_acl'
                        id: 'b2c9d9de1c164e4f98f6e05026650eee'
                    }
                    cpr_req_fin_nric_write_owner_acl: {
                        table: 'sys_security_acl'
                        id: '39aef738e76f42ecb6b6ce4793f29da1'
                    }
                    cpr_req_read_owner_acl: {
                        table: 'sys_security_acl'
                        id: '1d11b67635d34d49a9a403fc46ffe1ff'
                    }
                    cpr_req_read_staff_acl: {
                        table: 'sys_security_acl'
                        id: '98d86e328adf4a2d945d445ade62652a'
                    }
                    cpr_req_related_list: {
                        table: 'sys_ui_related_list'
                        id: '63d45d3cbca240389eeedbc7aa4f7ad6'
                    }
                    cpr_req_write_admin_acl: {
                        table: 'sys_security_acl'
                        id: '64dddc4c5a32471cb47c9c1e26416043'
                    }
                    cpr_req_write_owner_acl: {
                        table: 'sys_security_acl'
                        id: '1c9ac2168ae6421091d810a97eda8d16'
                    }
                    cpr_sla_request_resolution: {
                        table: 'contract_sla'
                        id: '3e1738844acd498d97b67a4db3046f40'
                    }
                    cpr_sla_task_fulfillment: {
                        table: 'contract_sla'
                        id: '874e281ba56947b5961379b4da2b30ea'
                    }
                    cpr_task_create_acl: {
                        table: 'sys_security_acl'
                        id: '77e0e501334e426191a1f7f6159a4242'
                    }
                    cpr_task_delete_acl: {
                        table: 'sys_security_acl'
                        id: '4a62b3d127a24de5b3da0e1463b42435'
                    }
                    cpr_task_read_acl: {
                        table: 'sys_security_acl'
                        id: 'cd971b26b5fe40c1b75afd4abbcd2f80'
                    }
                    cpr_task_write_acl: {
                        table: 'sys_security_acl'
                        id: '847b42aba94f41b083846921219b8efa'
                    }
                    cpr_ui_action_activate: {
                        table: 'sys_ui_action'
                        id: 'aa0a9731b67e4932b9b0193f1861ab6b'
                    }
                    cpr_ui_action_complete_roles: {
                        table: 'sys_ui_action'
                        id: 'a3cef6cf260f40fbae6195d5171070bc'
                    }
                    cpr_ui_action_complete_task: {
                        table: 'sys_ui_action'
                        id: 'a3372680b3034b899ab5d6e1412417c1'
                    }
                    cpr_ui_action_submit: {
                        table: 'sys_ui_action'
                        id: '6b1b9d3275a94d21b8fd0edbe6bf2576'
                    }
                    cpr_w_audit_closed_trend: {
                        table: 'par_dashboard_widget'
                        id: '551406febf8c40e7a0d9ae82d48fb8cf'
                    }
                    cpr_w_audit_docs_list: {
                        table: 'par_dashboard_widget'
                        id: '23d79bcfc0ee47d1b491000b2b3b7898'
                    }
                    cpr_w_audit_docs_status: {
                        table: 'par_dashboard_widget'
                        id: 'a741f6c9f25846bc9410350b750663e4'
                    }
                    cpr_w_chart_by_status: {
                        table: 'par_dashboard_widget'
                        id: 'dc24abcd52de4b77ade3cb16008a947a'
                    }
                    cpr_w_chart_by_type: {
                        table: 'par_dashboard_widget'
                        id: 'ed2a7a0463b04b5086ba2ad623893959'
                    }
                    cpr_w_chart_tasks_by_state: {
                        table: 'par_dashboard_widget'
                        id: 'e0c7815f8f5042c2bdd92854060110d5'
                    }
                    cpr_w_kpi_active: {
                        table: 'par_dashboard_widget'
                        id: 'a78fb7fecda440d0986f83f4df9cc834'
                    }
                    cpr_w_kpi_awaiting_activation: {
                        table: 'par_dashboard_widget'
                        id: '48f319da25734277b68581acad3cc671'
                    }
                    cpr_w_kpi_awaiting_approval: {
                        table: 'par_dashboard_widget'
                        id: '7c37804193b945bcb5aa0be5df950a63'
                    }
                    cpr_w_kpi_complete: {
                        table: 'par_dashboard_widget'
                        id: '0c423f5823f74fcba99d6c4e3e42f908'
                    }
                    cpr_w_kpi_in_fulfillment: {
                        table: 'par_dashboard_widget'
                        id: '81a4268a1b70435d95c6639201680438'
                    }
                    cpr_w_kpi_pending_roles: {
                        table: 'par_dashboard_widget'
                        id: '2e2aaa58d4454221891408999acb7f5c'
                    }
                    cpr_w_list_active_requests: {
                        table: 'par_dashboard_widget'
                        id: 'c62fb3f563be4dd1aad0a665662ca3b7'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'f3142dc03a5f4d1ca6afa272ebebfbb3'
                    }
                    'src_server_corppass-handlers_ts': {
                        table: 'sys_module'
                        id: '123f57beb08e484c8947d0b3b59da9a9'
                    }
                    'src_server_corppass-logic_js': {
                        table: 'sys_module'
                        id: '0a068969475949b5830209587f333f1e'
                    }
                }
                composite: [
                    {
                        table: 'sys_variable_value'
                        id: '0060b0bbd4534a8aae62a79322828b1f'
                        key: {
                            document_key: '63e42867a7c14e36a499c07fe4a3f70a'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '00e29fb73a844cee806626967b6f1198'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'corppass_role'
                            value: 'approver_entity'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '016e03987d5c4666b73304153463dcd2'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'entity_uen'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0347cc66d13641bc9444d8053d668406'
                        key: {
                            sys_security_acl: '1291c66924ba4c9bacef8ab698dcb841'
                            sys_user_role: {
                                id: '66f10845f2c24a52b1196941e951d23b'
                                key: {
                                    name: 'x_temp3_corppass.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '036678f201cc408f95640832af12a641'
                        key: {
                            document_key: '420d10ef203149658f09764ef0f3c077'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '04234dc949964d429a96b45cd3eb8a29'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '04c72dd9e8fb4abb86832f20a9f58bcd'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'requested_for'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '04d7e6081ea64af4b2abf9abc59d9ee3'
                        key: {
                            document_key: 'b08326f29d9e40e493be94f50333e204'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0602a22ab1a64608be3fdb15807ba7df'
                        key: {
                            document_key: '262e5960846f4998979558941ac0311f'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '077f192c0eba43708c7abb326f29b89a'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'pass_status'
                            value: 'pending_role_assignment'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '078dcf29787343eaa1be36ba54f782b3'
                        key: {
                            ui_policy: {
                                id: '77ce80202330469c9bde8d698a6df1fc'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Lock core fields and hide raw FIN / NRIC once request is Complete or Rejected'
                                }
                            }
                            field: 'fin_nric'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0820ab3ce6c34f238a4cc193713f8af2'
                        key: {
                            document_key: 'e3293f2b6f35468cbc78a1ed0606833b'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '08adcc11e5e24d3686fa4d9e1b8a138c'
                        key: {
                            document_key: '834a016f5417479abe8501e689ed4927'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '096a0be7b15b4651bf081d4a9cc89fa0'
                        key: {
                            document_key: 'b08326f29d9e40e493be94f50333e204'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0a1577ea9a79480daccd5bd3dedfcd40'
                        key: {
                            document_key: 'c2eefaee813e453395b30a308c012a15'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0a2284e89f644b1abad4659a361644b1'
                        key: {
                            document_key: 'bce4eaf41a80483e9cc8489de2d08bb8'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0a9ce5d1d4fd4695b7ad0c7366710202'
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assignment_group'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0b01ffebac344a8aa76b0f0f823e0a5a'
                        key: {
                            document_key: '63e42867a7c14e36a499c07fe4a3f70a'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0c307aacb0544c21a5e3c342d053299f'
                        key: {
                            name: 'x_temp3_corppass_task'
                            element: 'fulfillment_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0c5e029b07ac42bf9ccfe462749d43d8'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'verified_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0df79db676fa4109bed0ffc41b92fe4e'
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0e13a32ca0544f3990dd3e18d6f397c7'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'pass_status'
                            value: 'awaiting_approval'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '0ea784dccee44ea9909deb7b248b7d8d'
                        key: {
                            list_id: {
                                id: '6ba283cfcd43451a82fd8dc7f09c6a03'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'pass_status'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '0f1a0a62ed8548c5a58bbf3ee47d5966'
                        key: {
                            list_id: {
                                id: '2b1371ad6908435f8c2ee511ab9c043b'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_updated_on'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '113f63dfe23c41ca9fd275ecdaf43a37'
                        key: {
                            document_key: 'a5775287ff9645cea1903dcb9d7ffcb9'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '121a32e4bae24a048d69d703ff9b0107'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'document_type'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '12d31a29bc6a4bb58d528029bbf78844'
                        key: {
                            sys_security_acl: '7f0e2454b0da4abc9de2711016b8458e'
                            sys_user_role: {
                                id: '7559bdccddae46d9acd4428a44ae28f6'
                                key: {
                                    name: 'x_temp3_corppass.fulfiller'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '12f4c547fc1e46b4808ff7872eb370d4'
                        key: {
                            id: '6c6a621a1ff54c6693e86cf1af7d6d98'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '147383dfb0a747d99ed4a6bab34d07bc'
                        key: {
                            test_suite: '5bb297133c0b42d585432b8f692d98a9'
                            test: 'af0efd2695f14515a3c1df39ca273c65'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1491c9dff84f4ea59ed023026b613139'
                        key: {
                            list_id: {
                                id: '6ba283cfcd43451a82fd8dc7f09c6a03'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_updated_on'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '15827369f1824bbbb72ccbac014c7b80'
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'entity_uen'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '16019dbf580a4de4ad43e89316d8ad62'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'request_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1664a41f7aa341b2a6c4cd0e4b1d25bc'
                        key: {
                            document_key: '127a9d9dbd13458da6db6ab42406a60b'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '16845cf668994cefb09254feea5b808d'
                        key: {
                            document_key: '262e5960846f4998979558941ac0311f'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '169d90af1524468b93c2309f995c05ad'
                        key: {
                            document_key: '420d10ef203149658f09764ef0f3c077'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '16e64dd51fba4703bf3c56b36c39febf'
                        key: {
                            document_key: '262e5960846f4998979558941ac0311f'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '17245f0fd5c545eda1ebeeb9070cc466'
                        key: {
                            id: '420d10ef203149658f09764ef0f3c077'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '175df53bf20e4f62a6a3cf9d9b6f5791'
                        key: {
                            document_key: 'b255c81251074974a2734fafc8994424'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '18aab9f2458a45c89519abaf06e47362'
                        key: {
                            sys_security_acl: 'f4836a8b85084dad9355c12b5dbb1127'
                            sys_user_role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '19b8701846934d1a90153303c20ab200'
                        key: {
                            sys_ui_section: {
                                id: '9c32ef39541645fea659f3e7096fd68d'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    caption: 'Fulfillment Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'fulfillment_notes'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1a5a106ff18a4c63a712c737ea1ffeca'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'fin_nric_masked'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '1c1a647823dd4226b0e69611337b1528'
                        deleted: true
                        key: {
                            table: 'x_temp3_corppass_request'
                            short_description: 'Make Corporate Pass Role mandatory for New and Change requests'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1c33784373614fb7bc5b94266e9138a2'
                        key: {
                            document_key: 'c8ffff29e5324629972ef4279d14246c'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1c5a2dcd140a40799c5fb23666093a7f'
                        key: {
                            name: 'x_temp3_corppass_task'
                            element: 'task_type'
                            value: 'revoke'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1c7cc8a19d5b4a40834801ce4888ca6f'
                        key: {
                            list_id: {
                                id: '4b40e0a8703c4774948c3b4b5c151fe1'
                                key: {
                                    name: 'x_temp3_corppass_document'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'verification_status'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1e054ab2a2f84588b17134a7efdbfaed'
                        key: {
                            document_key: 'b255c81251074974a2734fafc8994424'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1e516f6fe7e64634b34665c692b9bf03'
                        key: {
                            sys_security_acl: '1291c66924ba4c9bacef8ab698dcb841'
                            sys_user_role: {
                                id: '7559bdccddae46d9acd4428a44ae28f6'
                                key: {
                                    name: 'x_temp3_corppass.fulfiller'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1ee9666842444b4286173bdb08c07013'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '1f1865e42a554db9ba6003a5f33f3104'
                        key: {
                            category: 'x_temp3_corppass_request'
                            prefix: 'CPR'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '20461b61a18d4a1487e689471d3126f9'
                        key: {
                            role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                            contains: {
                                id: '66f10845f2c24a52b1196941e951d23b'
                                key: {
                                    name: 'x_temp3_corppass.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2281c063559744f3bd2d2738652c9eac'
                        key: {
                            document_key: '116313775d71466e963d260a6706b423'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '231f47cd219e4c7cb71c7fd01db52cc6'
                        key: {
                            document_key: 'b255c81251074974a2734fafc8994424'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '24ec04065c9f4688b7c8382d7ed79787'
                        key: {
                            document_key: '127a9d9dbd13458da6db6ab42406a60b'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '25ccaf5964264e9aa7df61d147f32a35'
                        key: {
                            sys_security_acl: 'b2c9d9de1c164e4f98f6e05026650eee'
                            sys_user_role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '25cf00ba22154ff49dfe21561c0e3986'
                        key: {
                            list_id: {
                                id: '2b1371ad6908435f8c2ee511ab9c043b'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '26e467643ff24bd0b39fb4dfd5695014'
                        key: {
                            sys_ui_section: {
                                id: '9c32ef39541645fea659f3e7096fd68d'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    caption: 'Fulfillment Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'parent'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '27078ad561ad47a082feddfe4d05d159'
                        key: {
                            sys_security_acl: 'a844a0b5624f48f088738633c0b49270'
                            sys_user_role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '2991754802a54d09834dc43847fc2513'
                        key: {
                            dashboard: '17dbcbc444e348edbfd54bfd28fc5e15'
                            user: 'NULL'
                            group: 'NULL'
                            role: 'x_temp3_corppass.admin'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '29d49719362b4485a991ccec7dddddce'
                        key: {
                            list_id: {
                                id: '2b1371ad6908435f8c2ee511ab9c043b'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'parent'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '2b1371ad6908435f8c2ee511ab9c043b'
                        key: {
                            name: 'x_temp3_corppass_task'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b714c432bc546dcb7a4a579f404f660'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'verified_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2c831a994e34475bb0f9cbcd44a7c1a2'
                        key: {
                            sys_security_acl: '77e0e501334e426191a1f7f6159a4242'
                            sys_user_role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2ca9d090fd5742ff865e0c0ddbe7822c'
                        key: {
                            document_key: 'db23dc8d3adb422c99fbeceb1d852f2d'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2d281870935c4a3f87755790bc930cda'
                        key: {
                            document_key: '834a016f5417479abe8501e689ed4927'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2ddea0c53d12450584ca62cc6f3b1e58'
                        key: {
                            sys_ui_section: {
                                id: '9c32ef39541645fea659f3e7096fd68d'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    caption: 'Fulfillment Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3060a61ebd984d74ad6cc989857f2ec5'
                        key: {
                            sys_ui_section: {
                                id: 'cd767632bd284fd7a720624a7f54ef1d'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Notes & Activity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '3101f1f95b094db8aa12685b8dcd5f18'
                        key: {
                            id: 'b08326f29d9e40e493be94f50333e204'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '32ec2f6970fb4902b3bb6cd9e466c78b'
                        key: {
                            id: 'bce4eaf41a80483e9cc8489de2d08bb8'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '33556160183d42368a9e199341470c4a'
                        key: {
                            sys_ui_section: {
                                id: '9c32ef39541645fea659f3e7096fd68d'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    caption: 'Fulfillment Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '33a1d09fba8b479982a87ebe69496d34'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'corppass_role'
                            value: 'acceptor'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '34a03302a99f4abea3ea44611cfbd0a8'
                        key: {
                            document_key: 'e3293f2b6f35468cbc78a1ed0606833b'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '352299a8fd294787a8f74715c23da7e8'
                        key: {
                            sys_security_acl: '98d86e328adf4a2d945d445ade62652a'
                            sys_user_role: {
                                id: 'c2f6131b72334df086a165b6e8ac8df1'
                                key: {
                                    name: 'x_temp3_corppass.approver'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '357b6dc840eb47b09638852b8895b711'
                        key: {
                            list_id: {
                                id: '6ba283cfcd43451a82fd8dc7f09c6a03'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'requested_for'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '3597a3d317674a258f5abe2baecb7c28'
                        key: {
                            ui_policy: {
                                id: '551efbddcebc4168ad106dc3d8b7a411'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Allow Request Type and FIN / NRIC editing while Open; lock after submission'
                                }
                            }
                            field: 'request_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3599dd8eef8e4bd6ae25a06ccef1e9f0'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'verification_status'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '35aa27aafb23474cb28727b00b77cc82'
                        key: {
                            sys_ui_action: 'a3372680b3034b899ab5d6e1412417c1'
                            sys_user_role: {
                                id: '7559bdccddae46d9acd4428a44ae28f6'
                                key: {
                                    name: 'x_temp3_corppass.fulfiller'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3609c038f5b742e082ddbd25eb5c52d9'
                        key: {
                            sys_ui_section: {
                                id: '9c32ef39541645fea659f3e7096fd68d'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    caption: 'Fulfillment Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '36425c505dcd472b82603cc633cc2fa0'
                        key: {
                            name: 'x_temp3_corppass_task'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '374e358d2d9b419bbc93e648283dbbb5'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'fin_nric'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '39998f9863244012abeb0dd594264f96'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'pass_status'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3a46725f0db14e23892c60639b4a428f'
                        key: {
                            document_key: '420d10ef203149658f09764ef0f3c077'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3a6d3ef4405b4f1899ab4f1f736e4469'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'verification_status'
                            value: 'verified'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3a9e6fc4874c4af7a1b0bc1eb4806b4c'
                        key: {
                            name: 'x_temp3_corppass_task'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3c58cdc3ae2847da86ae81e77640b1bd'
                        key: {
                            list_id: {
                                id: '6ba283cfcd43451a82fd8dc7f09c6a03'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'fin_nric_masked'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3d9175967954468e9c2348ddaf42adc8'
                        key: {
                            document_key: 'e3e37f9b8ec14a8c9ece26a51c59342d'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3de87e20c7b6490788cce4e3fd4fbebc'
                        key: {
                            sys_security_acl: 'cd971b26b5fe40c1b75afd4abbcd2f80'
                            sys_user_role: {
                                id: '7559bdccddae46d9acd4428a44ae28f6'
                                key: {
                                    name: 'x_temp3_corppass.fulfiller'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3e88d6b9e0f245af9c617f7edd8c4046'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'document_name'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3e9faddbec034540864b30f1e1107085'
                        key: {
                            sys_security_acl: '9e60962fb3e04ab28669e33748bfd573'
                            sys_user_role: {
                                id: '7559bdccddae46d9acd4428a44ae28f6'
                                key: {
                                    name: 'x_temp3_corppass.fulfiller'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '407c083676e541d6902fc03c5e5d2cc1'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'request_type'
                            value: 'new'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '40df6ac15ec1448685f778294e3a8c8f'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'document_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '40e8a2a0fe02434a8ff1c1365ba05c44'
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'fin_nric_masked'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '419591c3ebf7410298a4543d6ce8c2fd'
                        key: {
                            sys_security_acl: '7f0e2454b0da4abc9de2711016b8458e'
                            sys_user_role: {
                                id: '8b1810d05cb544ad86195475738b9837'
                                key: {
                                    name: 'x_temp3_corppass.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '41b5c66412e54c2090e09e948f1e78a5'
                        key: {
                            document_key: '6c6a621a1ff54c6693e86cf1af7d6d98'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '440c600307c14adbb30fa038fd025fff'
                        key: {
                            sys_security_acl: '847b42aba94f41b083846921219b8efa'
                            sys_user_role: {
                                id: '7559bdccddae46d9acd4428a44ae28f6'
                                key: {
                                    name: 'x_temp3_corppass.fulfiller'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '45aeacfdd6d14a9da50072f085c5fe48'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: '77ce80202330469c9bde8d698a6df1fc'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Lock core fields and hide raw FIN / NRIC once request is Complete or Rejected'
                                }
                            }
                            field: 'request_type'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '45b938ea686743c4a767970ed1b41079'
                        key: {
                            document_key: '127a9d9dbd13458da6db6ab42406a60b'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '476d1b8ec74c4400ad17f463f954d912'
                        key: {
                            document_key: 'e3e37f9b8ec14a8c9ece26a51c59342d'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '496ec0a3bf84479fafe79be681f50881'
                        key: {
                            list_id: {
                                id: '6ba283cfcd43451a82fd8dc7f09c6a03'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'approval'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '49ecf6654c3b4a7d8df5f9d981d431d2'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: '540de279027646668e9be1ddf818a0b2'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Make core fields read-only once request is Complete or Rejected'
                                }
                            }
                            field: 'requested_for'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '4a23743edf514fcc9bd358b7c149e677'
                        key: {
                            name: 'x_temp3_corppass_request'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4a645ea52ddd4766b999208abc8379dc'
                        key: {
                            sys_security_acl: '98d86e328adf4a2d945d445ade62652a'
                            sys_user_role: {
                                id: '7559bdccddae46d9acd4428a44ae28f6'
                                key: {
                                    name: 'x_temp3_corppass.fulfiller'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '4b40e0a8703c4774948c3b4b5c151fe1'
                        key: {
                            name: 'x_temp3_corppass_document'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary_override'
                        id: '4b8bc958c2834cec882e7ae67c6e2381'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4b9eff41ddba499da741c8464d24c264'
                        key: {
                            sys_security_acl: '0508a010a028481ea3131da640849bbb'
                            sys_user_role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '51091bdc2c5749d59c51d71234772f32'
                        key: {
                            sys_ui_action: 'aa0a9731b67e4932b9b0193f1861ab6b'
                            sys_user_role: {
                                id: '66f10845f2c24a52b1196941e951d23b'
                                key: {
                                    name: 'x_temp3_corppass.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '51bb1d1cfc874109ac453cc1c4f22dd3'
                        key: {
                            ui_policy: {
                                id: '77ce80202330469c9bde8d698a6df1fc'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Lock core fields and hide raw FIN / NRIC once request is Complete or Rejected'
                                }
                            }
                            field: 'justification'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '52ebdb912cc84387a8bdee2145c4ddcb'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'verification_status'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '540de279027646668e9be1ddf818a0b2'
                        deleted: true
                        key: {
                            table: 'x_temp3_corppass_request'
                            short_description: 'Make core fields read-only once request is Complete or Rejected'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5433420dbc2f423692930b70b5580434'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'corppass_role'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '54ecb1f5a6b847a2bfef1f3e57786db7'
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'justification'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '551efbddcebc4168ad106dc3d8b7a411'
                        key: {
                            table: 'x_temp3_corppass_request'
                            short_description: 'Allow Request Type and FIN / NRIC editing while Open; lock after submission'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '565736bcad1b41768cd172a16c4692d0'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'corppass_role'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '579d27f79c8e4e12b0d1461c62a1c335'
                        key: {
                            sys_ui_action: 'a3cef6cf260f40fbae6195d5171070bc'
                            sys_user_role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '5825f0966f5d4451ae95ae420d4dc336'
                        key: {
                            id: 'db23dc8d3adb422c99fbeceb1d852f2d'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5941d400b423443f87edd14b17c69a7c'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'role_assigned_by'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '59b6e8e3dcbd47b39f17e90835a3edf5'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '13'
                        }
                    },
                    {
                        table: 'par_dashboard_visibility'
                        id: '59e01b1d10e543a6bd450851ca72f3ed'
                        key: {
                            dashboard: '17dbcbc444e348edbfd54bfd28fc5e15'
                            experience: '08c73d60537101100834ddeeff7b1287'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '59f222a898f042d6beef9050976d09ae'
                        key: {
                            sys_ui_section: {
                                id: '9c32ef39541645fea659f3e7096fd68d'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    caption: 'Fulfillment Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5a235c3f017144f994b5a516493d5c13'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '5a84ea8139284539a887abc58770330a'
                        key: {
                            list_id: {
                                id: '6ba283cfcd43451a82fd8dc7f09c6a03'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'request_type'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '5aa93511e71b4a72898e5fe439fbe3ee'
                        key: {
                            list_id: {
                                id: '4b40e0a8703c4774948c3b4b5c151fe1'
                                key: {
                                    name: 'x_temp3_corppass_document'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'document_name'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '5cdafe7c24cb4951bbea96ba1f6f79d6'
                        key: {
                            list_id: {
                                id: '6ba283cfcd43451a82fd8dc7f09c6a03'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'corppass_role'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5d2b421d262e4986b340be6a423246f7'
                        key: {
                            document_key: 'db23dc8d3adb422c99fbeceb1d852f2d'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5d4bc30189ce449c8d01a59a3b7a5463'
                        key: {
                            sys_security_acl: '64dddc4c5a32471cb47c9c1e26416043'
                            sys_user_role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5dc18880fd0c4b758d16db5b199b4e3a'
                        key: {
                            document_key: 'cc709e044e8a4e4b85799923bac7e843'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5e16520325f84a1bad3e227e0901d401'
                        key: {
                            sys_security_acl: '1d11b67635d34d49a9a403fc46ffe1ff'
                            sys_user_role: {
                                id: '66f10845f2c24a52b1196941e951d23b'
                                key: {
                                    name: 'x_temp3_corppass.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5eee79f1a8e84ecc8f37ac794787d68a'
                        key: {
                            sys_ui_section: {
                                id: '7a917560834e46f0adc158e799f19b66'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Activation & Role Assignment Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'role_assigned_on'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5f75f44ffbf3400bbe0295932719a715'
                        key: {
                            sys_security_acl: 'cd971b26b5fe40c1b75afd4abbcd2f80'
                            sys_user_role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5f7afa61ff924e5dbfafb3c77dbadae3'
                        key: {
                            document_key: 'e3293f2b6f35468cbc78a1ed0606833b'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '5fa1b9f760b6418baa35124070a21449'
                        key: {
                            ui_policy: {
                                id: '77ce80202330469c9bde8d698a6df1fc'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Lock core fields and hide raw FIN / NRIC once request is Complete or Rejected'
                                }
                            }
                            field: 'entity_uen'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '60485b48050040209f9d4570735d03c8'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'corppass_role'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '615b94766a4745928e718d0f5119cbf6'
                        key: {
                            list_id: {
                                id: '4b40e0a8703c4774948c3b4b5c151fe1'
                                key: {
                                    name: 'x_temp3_corppass_document'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'document_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '62817c6d814c496bb954b574d004ec38'
                        key: {
                            sys_ui_section: {
                                id: '7a917560834e46f0adc158e799f19b66'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Activation & Role Assignment Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activated_on'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6302532f22b44b9087053cccb47f69e3'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'corppass_role'
                            value: 'enquiry_user'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '63359a6aabef4c87b5045dcacef2f08a'
                        key: {
                            dashboard: '17dbcbc444e348edbfd54bfd28fc5e15'
                            dashboard_tab: '9f73c3edc915489f86f8600fc1830aae'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '633ba43b46334d3ca1ad1f95c765ec95'
                        key: {
                            document_key: 'a5775287ff9645cea1903dcb9d7ffcb9'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6344ad1a9f704fcdb79e08ee7083bfe2'
                        key: {
                            document_key: '262e5960846f4998979558941ac0311f'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '638867f6e5ed4588ab17d1482a83c04b'
                        key: {
                            dashboard: '17dbcbc444e348edbfd54bfd28fc5e15'
                            user: 'NULL'
                            group: 'NULL'
                            role: 'x_temp3_corppass.auditor'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '641dc30dc68e483c8c47c49f49e15629'
                        key: {
                            sys_ui_form: {
                                id: '9a814fa33e09477aaf0d55dc4b892a92'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '7a917560834e46f0adc158e799f19b66'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Activation & Role Assignment Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '650aeb36d734409b84e501af82782b06'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'corppass_role'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6514a1233ad846faa3f0339ef4c0233c'
                        key: {
                            list_id: {
                                id: '4b40e0a8703c4774948c3b4b5c151fe1'
                                key: {
                                    name: 'x_temp3_corppass_document'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'request'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '659fa319c47a46058604b7d965ec2721'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'request_type'
                            value: 'terminate'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '66f10845f2c24a52b1196941e951d23b'
                        key: {
                            name: 'x_temp3_corppass.requester'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '68b861d9a7774468a5fc02ae1de5fe05'
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'requested_for'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '68d5763bfdfe4d258776a9202efdf023'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '693e43b1ca4f4c829177fd1e3b6255e8'
                        key: {
                            sys_security_acl: '39aef738e76f42ecb6b6ce4793f29da1'
                            sys_user_role: {
                                id: '66f10845f2c24a52b1196941e951d23b'
                                key: {
                                    name: 'x_temp3_corppass.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6a3c95105e79419095652b923d3074ae'
                        key: {
                            document_key: 'c2eefaee813e453395b30a308c012a15'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6a6cf8e5173945ab881def5294a8b460'
                        key: {
                            document_key: '6c6a621a1ff54c6693e86cf1af7d6d98'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '6a73de84b49f412d835fc5acada5708d'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'verification_status'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '6af218fabd234c12b782c5da79dcfc4e'
                        key: {
                            ui_policy: {
                                id: '917b9cf5b77f4a778d21dc5c65eed4ee'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Keep Status and Masked FIN/NRIC read-only on form'
                                }
                            }
                            field: 'fin_nric_masked'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '6ba283cfcd43451a82fd8dc7f09c6a03'
                        key: {
                            name: 'x_temp3_corppass_request'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6d31895f230e4ddd909a9bdc75fd7c13'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'pass_status'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '6d9e1031b11844d1a6be03bce2952b79'
                        key: {
                            id: 'c8ffff29e5324629972ef4279d14246c'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6df2d0626e784d599392af14a9908416'
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'corppass_role'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6e04f6a3cd24454cb1056474674b5d31'
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6f7d9061f0de454e8c21fc0d4b19ad73'
                        key: {
                            document_key: '420d10ef203149658f09764ef0f3c077'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '702708036ac843cf8efa040bda7cd077'
                        key: {
                            sys_ui_section: {
                                id: '7a917560834e46f0adc158e799f19b66'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Activation & Role Assignment Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '7168636c96ff4d67a6296d2e54b56bef'
                        key: {
                            table: 'x_temp3_corppass_request'
                            short_description: 'Hide Corporate Pass Role on Terminate; require it on New and Change'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '725fd9bdeb8545d3a985af323332931e'
                        key: {
                            category: 'x_temp3_corppass_task'
                            prefix: 'CPT'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7352839d870b4af78103c91bf8103ee5'
                        key: {
                            document_key: 'e3293f2b6f35468cbc78a1ed0606833b'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '73ee3bf60c844991a4393b05786827db'
                        key: {
                            document_key: 'b08326f29d9e40e493be94f50333e204'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '7559bdccddae46d9acd4428a44ae28f6'
                        key: {
                            name: 'x_temp3_corppass.fulfiller'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '756f0197cb6044288296bae926933136'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'document_type'
                            value: 'role_matrix'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7571d6da3ae24c19ba7390f7846372c0'
                        key: {
                            document_key: 'db23dc8d3adb422c99fbeceb1d852f2d'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '76065ae1a72c47de9d3006160e9f96cf'
                        key: {
                            document_key: 'e3293f2b6f35468cbc78a1ed0606833b'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '764aeec3605d4870bb570fe94f34e62d'
                        deleted: true
                        key: {
                            table: 'x_temp3_corppass_request'
                            short_description: 'Require Corporate Pass Role for New and Change requests; hide on Terminate'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '76a0c6a922964a2cb318181d94be6035'
                        key: {
                            list_id: {
                                id: '2b1371ad6908435f8c2ee511ab9c043b'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'task_type'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '77ce80202330469c9bde8d698a6df1fc'
                        key: {
                            table: 'x_temp3_corppass_request'
                            short_description: 'Lock core fields and hide raw FIN / NRIC once request is Complete or Rejected'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '77d7e478098e4833b4bace33d0e177d2'
                        key: {
                            document_key: '116313775d71466e963d260a6706b423'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7952e67045414cc7bf9a53c95063f96f'
                        key: {
                            document_key: 'db23dc8d3adb422c99fbeceb1d852f2d'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '79951cdc3e2948008f539f049d6aa9d0'
                        key: {
                            name: 'x_temp3_corppass_task'
                            element: 'task_type'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '79f36126d48a44e29c3647e526df4531'
                        key: {
                            document_key: 'c2eefaee813e453395b30a308c012a15'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7a3b8bcb1d7347d3a8db0f85137f742a'
                        key: {
                            sys_security_acl: '9e60962fb3e04ab28669e33748bfd573'
                            sys_user_role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7a4cbfdf4e3641ab9df33158171fcb91'
                        key: {
                            document_key: 'c8ffff29e5324629972ef4279d14246c'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '7a917560834e46f0adc158e799f19b66'
                        key: {
                            name: 'x_temp3_corppass_request'
                            caption: 'Activation & Role Assignment Audit'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7a979606a4284cd695219dc354b28c41'
                        key: {
                            document_key: '6c6a621a1ff54c6693e86cf1af7d6d98'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7aa285e31eab42c0a28b120e96c3fa10'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'pass_status'
                            value: 'awaiting_user_activation'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '7b86e677b34a436b925fe87c2b88bba1'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'request_type'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7c4319589a6c4c588dffc05507b2e7bf'
                        key: {
                            document_key: 'b08326f29d9e40e493be94f50333e204'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '7c95660c3ca743c199726cced125ae2e'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: '77ce80202330469c9bde8d698a6df1fc'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Lock core fields and hide raw FIN / NRIC once request is Complete or Rejected'
                                }
                            }
                            field: 'pass_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7e234e4b14e44abab89a156830abf031'
                        key: {
                            name: 'x_temp3_corppass_task'
                            element: 'task_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7e2bee91efea46b69cf71f9c202dc00d'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'pass_status'
                            value: 'in_fulfillment'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7e9823c23e3143fdb9d385c288ed1dff'
                        key: {
                            document_key: 'bce4eaf41a80483e9cc8489de2d08bb8'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7ec615399a7442a9b88e7632de5ec4ae'
                        key: {
                            sys_security_acl: '7f0e2454b0da4abc9de2711016b8458e'
                            sys_user_role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '7f187683e34940858c51279f85d4e9c6'
                        key: {
                            id: 'cc709e044e8a4e4b85799923bac7e843'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '7f66cb052cea464ebcaf55130ac70308'
                        key: {
                            dashboard: '17dbcbc444e348edbfd54bfd28fc5e15'
                            user: 'NULL'
                            group: 'NULL'
                            role: 'x_temp3_corppass.fulfiller'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '805aafbf55d34a21af416d247c56fc0c'
                        key: {
                            ui_policy: {
                                id: '551efbddcebc4168ad106dc3d8b7a411'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Allow Request Type and FIN / NRIC editing while Open; lock after submission'
                                }
                            }
                            field: 'fin_nric'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8092c74dcdb54591ab4cfe75c83e50c4'
                        key: {
                            name: 'x_temp3_corppass_task'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '8109451b65894ba6bacbfa84626e7abc'
                        key: {
                            role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                            contains: {
                                id: 'c2f6131b72334df086a165b6e8ac8df1'
                                key: {
                                    name: 'x_temp3_corppass.approver'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '826ee975e9774a94be3228bba5026f2d'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'fin_nric_masked'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '83755da26cf74952ba5ff913241eeb9a'
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'approval'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '839b79e2415b445583da7b9d347ca6d1'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8427d78afd2345b58a4e07f4e67767fd'
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'pass_status'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '85a67c8e318f48bb8428807b505ca384'
                        key: {
                            document_key: 'c2eefaee813e453395b30a308c012a15'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '862df0fc626e45d4999a56aacbc15edc'
                        key: {
                            sys_security_acl: '1291c66924ba4c9bacef8ab698dcb841'
                            sys_user_role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '86af241ac7ec48058c919b7b6f749d26'
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8a4b31f45d584e0687aa6a11966dbc50'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'approval'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8aa52563a12c4ca5ae4fdbc4093ba418'
                        key: {
                            document_key: 'c8ffff29e5324629972ef4279d14246c'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '8b1810d05cb544ad86195475738b9837'
                        key: {
                            name: 'x_temp3_corppass.auditor'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8cd8a03e2b7647949804d2eb3150dd2d'
                        key: {
                            document_key: 'c2eefaee813e453395b30a308c012a15'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8cee7b2d9cd34590b19fbd9db26367a7'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'request_type'
                            value: 'change'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '8d4d79365ee24a8fb0497c0478aedbe8'
                        key: {
                            name: 'x_temp3_corppass_task'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8e218a1a55584fd79753765eb1fe54d8'
                        key: {
                            document_key: 'cc709e044e8a4e4b85799923bac7e843'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '8e41f0af4a694c759f649eceded079eb'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: '540de279027646668e9be1ddf818a0b2'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Make core fields read-only once request is Complete or Rejected'
                                }
                            }
                            field: 'request_type'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '8fd836a08426457b8689704ad7214b8c'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: '1c1a647823dd4226b0e69611337b1528'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Make Corporate Pass Role mandatory for New and Change requests'
                                }
                            }
                            field: 'corppass_role'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '913143d558914d46bdfd2df0eca97e2a'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: '540de279027646668e9be1ddf818a0b2'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Make core fields read-only once request is Complete or Rejected'
                                }
                            }
                            field: 'corppass_role'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '917b9cf5b77f4a778d21dc5c65eed4ee'
                        key: {
                            table: 'x_temp3_corppass_request'
                            short_description: 'Keep Status and Masked FIN/NRIC read-only on form'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '91ed607e8d314a9280f0f4127cb565ae'
                        key: {
                            sys_security_acl: 'a844a0b5624f48f088738633c0b49270'
                            sys_user_role: {
                                id: '7559bdccddae46d9acd4428a44ae28f6'
                                key: {
                                    name: 'x_temp3_corppass.fulfiller'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9419b6ca004b4c049dfc6325c56dabab'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'activated_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '95a8ace39ccc40aca23d109e80a2ab04'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'corppass_role'
                            value: 'admin_user'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '95f9f0d41d6040f5a20557503b489fb0'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'pass_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '97f9ff94d43c445f99f1df24902b471b'
                        key: {
                            name: 'x_temp3_corppass_task'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '97fa9f4c4d1c419bb8fe87ea2aa14bd4'
                        key: {
                            document_key: 'c2eefaee813e453395b30a308c012a15'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '984cefed797b42179a7f7827d8e98e45'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'activated_by'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9875c455bee0497c91a7f085400cc913'
                        key: {
                            document_key: '146fceade5f645a784c7cbee5e227cbd'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9892ccda093c4cda8cf34bc50cf6d4b9'
                        key: {
                            sys_ui_section: {
                                id: '9c32ef39541645fea659f3e7096fd68d'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    caption: 'Fulfillment Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '99d21d6ca28f43e1b97a11d1af1638b6'
                        key: {
                            sys_security_acl: '847b42aba94f41b083846921219b8efa'
                            sys_user_role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9a09b72b03da45f4b0c20bcf59f6f233'
                        key: {
                            sys_ui_section: {
                                id: '9c32ef39541645fea659f3e7096fd68d'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    caption: 'Fulfillment Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9a14f153d29a440eb8cb118feb4e0472'
                        key: {
                            document_key: 'bce4eaf41a80483e9cc8489de2d08bb8'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '9a814fa33e09477aaf0d55dc4b892a92'
                        key: {
                            name: 'x_temp3_corppass_request'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9ae9e26a80a344108f96f34ca5df2376'
                        key: {
                            document_key: 'e3e37f9b8ec14a8c9ece26a51c59342d'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9b388a80a7f448aa990ec897e50d62b9'
                        key: {
                            document_key: 'b08326f29d9e40e493be94f50333e204'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '9c32ef39541645fea659f3e7096fd68d'
                        key: {
                            name: 'x_temp3_corppass_task'
                            caption: 'Fulfillment Task'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9d20b72deba4434ba518c5f674056e82'
                        key: {
                            document_key: 'cc709e044e8a4e4b85799923bac7e843'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9da2d32cb22c4f08a58509c2c23e0e96'
                        key: {
                            document_key: '146fceade5f645a784c7cbee5e227cbd'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9f7dbfbd3604427998780b9ec7fdab4e'
                        key: {
                            sys_ui_section: {
                                id: '9c32ef39541645fea659f3e7096fd68d'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    caption: 'Fulfillment Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'task_type'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9fa9851c11fe4c6eaae24a338eadd30c'
                        key: {
                            document_key: 'a5775287ff9645cea1903dcb9d7ffcb9'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a02aaa9121284744a0da923ad4e82a72'
                        key: {
                            name: 'x_temp3_corppass_task'
                            element: 'task_type'
                            value: 'provision'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a0e2d66653d143ffacd35ce3a5300d82'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'verification_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a15fd7f90077468fbf628db24a92174d'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'document_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a44fc99ec0494970ac5c5fc95745209e'
                        key: {
                            document_key: '6c6a621a1ff54c6693e86cf1af7d6d98'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'a476187b094a44b9a983bb2d0c46561a'
                        key: {
                            role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                            contains: {
                                id: '7559bdccddae46d9acd4428a44ae28f6'
                                key: {
                                    name: 'x_temp3_corppass.fulfiller'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'a4f001b18de04078a8cf05368a9003dc'
                        key: {
                            ui_policy: {
                                id: '917b9cf5b77f4a778d21dc5c65eed4ee'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Keep Status and Masked FIN/NRIC read-only on form'
                                }
                            }
                            field: 'pass_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a5aa98a60ff848da935e20f90381f906'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'request'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a7a35fff2dae47f8bfd2072058b5398c'
                        key: {
                            document_key: '63e42867a7c14e36a499c07fe4a3f70a'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'a7b33f92aaf8475da4dd81a71ea74ed9'
                        key: {
                            id: 'e3293f2b6f35468cbc78a1ed0606833b'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a7e40e225a6b47418e48de934eeb671d'
                        key: {
                            sys_security_acl: '98d86e328adf4a2d945d445ade62652a'
                            sys_user_role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a83ac7c55dbf4889b9f60c90fb96cf4a'
                        key: {
                            sys_ui_section: {
                                id: '7a917560834e46f0adc158e799f19b66'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Activation & Role Assignment Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'role_assigned_by'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a93164fa02f14080ad01f6d475b4df30'
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'request_type'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a9d3fd2a04bc464096d727da70f5504b'
                        key: {
                            document_key: '63e42867a7c14e36a499c07fe4a3f70a'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'aa0c1735fe674b718c49257377925c7e'
                        key: {
                            name: 'x_temp3_corppass_request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aa869f6902e14db9ae6678b8c79bcea0'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'activated_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'ac5948d1b2794e24a3c3b055951363e1'
                        key: {
                            ui_policy: {
                                id: '77ce80202330469c9bde8d698a6df1fc'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Lock core fields and hide raw FIN / NRIC once request is Complete or Rejected'
                                }
                            }
                            field: 'corppass_role'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'acff36978740438ebf3a922d86ca607e'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'pass_status'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'ad3ead95f3e74123954b90f901743ef1'
                        deleted: true
                        key: {
                            table: 'x_temp3_corppass_request'
                            short_description: 'Require raw FIN / NRIC while request is Open'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ae246915b85444a3bb1230e2ce116507'
                        key: {
                            document_key: 'c8ffff29e5324629972ef4279d14246c'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'afaf3d8dfd3a4a2f8cb9af24dd59bd31'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'verified_on'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'afe9e1b90f3148a5b9ee0ba68405a165'
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b153f7eb8dcc4d96860438e602b347f8'
                        key: {
                            list_id: {
                                id: '4b40e0a8703c4774948c3b4b5c151fe1'
                                key: {
                                    name: 'x_temp3_corppass_document'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'verified_on'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b2006f69edd4491883fd19bdb8446c88'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'document_type'
                            value: 'authorization_letter'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b24329f42bcc4b39b669d5eaed4a0368'
                        key: {
                            document_key: 'c2eefaee813e453395b30a308c012a15'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b31984e045e44ab6acb2c98b7630c710'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'request'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b3eba32aa15848b08da7fc41f0b786cc'
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'fin_nric'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b425746ee1434deb946cef8b241f5226'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'activated_on'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b514878b6f2343c2b51dbed61f1468a5'
                        key: {
                            document_key: '834a016f5417479abe8501e689ed4927'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b60b0e28cf504bb0aea1b8802c569bf4'
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b63613b2b75f486588523ec2b8d3ac11'
                        key: {
                            document_key: '262e5960846f4998979558941ac0311f'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_dictionary_override'
                        id: 'b6715f275f4b4201aca9b3de80b2c61b'
                        key: {
                            name: 'x_temp3_corppass_task'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'b72103c5bf184474985bb2aaafa006bd'
                        key: {
                            name: 'x_temp3_corppass.admin'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b764904743224b7f8012ba0e2d1d2ab0'
                        key: {
                            document_key: '834a016f5417479abe8501e689ed4927'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'b78936f10c6649c3933b2aeafedf4667'
                        key: {
                            sys_ui_form: {
                                id: '36425c505dcd472b82603cc633cc2fa0'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '9c32ef39541645fea659f3e7096fd68d'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    caption: 'Fulfillment Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b8a6c2d4a9834b5a9eddf44ed73ce110'
                        key: {
                            sys_security_acl: '0508a010a028481ea3131da640849bbb'
                            sys_user_role: {
                                id: '66f10845f2c24a52b1196941e951d23b'
                                key: {
                                    name: 'x_temp3_corppass.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b8bdc3d9bbe943338e04098b8f6a49da'
                        key: {
                            sys_security_acl: 'cd971b26b5fe40c1b75afd4abbcd2f80'
                            sys_user_role: {
                                id: '8b1810d05cb544ad86195475738b9837'
                                key: {
                                    name: 'x_temp3_corppass.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ba3ef9146c734de3af9a476339a9a8f8'
                        key: {
                            document_key: 'e3e37f9b8ec14a8c9ece26a51c59342d'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bdbbc4f436734e3894bb5f18d32022ab'
                        key: {
                            document_key: '146fceade5f645a784c7cbee5e227cbd'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'be3248e9b75247da964bc5b07844ccae'
                        key: {
                            sys_security_acl: '98d86e328adf4a2d945d445ade62652a'
                            sys_user_role: {
                                id: '8b1810d05cb544ad86195475738b9837'
                                key: {
                                    name: 'x_temp3_corppass.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'be402cb674c14d139fce29206d7cb991'
                        key: {
                            sys_ui_action: '6b1b9d3275a94d21b8fd0edbe6bf2576'
                            sys_user_role: {
                                id: '66f10845f2c24a52b1196941e951d23b'
                                key: {
                                    name: 'x_temp3_corppass.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'beb887def4a3480fb0ba9a6522534419'
                        key: {
                            document_key: '116313775d71466e963d260a6706b423'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c11e250e733b4ce1a4edbfe8e650ad3b'
                        key: {
                            name: 'x_temp3_corppass_task'
                            element: 'task_type'
                            value: 'modify'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'c218f2d37e2f4f03953d2b5affd10959'
                        key: {
                            ui_policy: {
                                id: '77ce80202330469c9bde8d698a6df1fc'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Lock core fields and hide raw FIN / NRIC once request is Complete or Rejected'
                                }
                            }
                            field: 'short_description'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'c2f6131b72334df086a165b6e8ac8df1'
                        key: {
                            name: 'x_temp3_corppass.approver'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c373905b6d7e489e943e5e7282e07b0f'
                        key: {
                            list_id: {
                                id: '4b40e0a8703c4774948c3b4b5c151fe1'
                                key: {
                                    name: 'x_temp3_corppass_document'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'verified_by'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c3ac8c6c5b4248f291adccd954afc564'
                        key: {
                            document_key: 'c8ffff29e5324629972ef4279d14246c'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c452f8f90fbf445db619a36c36fccd97'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'entity_uen'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c523cd19d92f4113951887fbcad8aa95'
                        key: {
                            sys_ui_section: {
                                id: '7a917560834e46f0adc158e799f19b66'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Activation & Role Assignment Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c5a7120aeff54ff9a6eedd8757430c8b'
                        key: {
                            list_id: {
                                id: '2b1371ad6908435f8c2ee511ab9c043b'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assignment_group'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c5cab8ad4d2546b7908bfce4a66c7487'
                        key: {
                            document_key: '127a9d9dbd13458da6db6ab42406a60b'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c713d3c274c64ed792ffeaa39d1136fb'
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c79490fba8cf4a97a3744acea753282d'
                        key: {
                            sys_ui_section: {
                                id: 'cd767632bd284fd7a720624a7f54ef1d'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Notes & Activity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c8614b93ff304d7a99bc016e3a96f29b'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'fin_nric'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c863fcfaccab441486ae56bf58fff50f'
                        key: {
                            list_id: {
                                id: '2b1371ad6908435f8c2ee511ab9c043b'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c99aa75a407e49c7b41b152b447a0ff2'
                        key: {
                            sys_ui_section: {
                                id: '9c32ef39541645fea659f3e7096fd68d'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    caption: 'Fulfillment Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c9f385ce4d864bca8fd1a221586ee458'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ca73c2090a6c421d977af9b36132b503'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'pass_status'
                            value: 'open'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'caa6a87705bb40318664f355b1e23572'
                        key: {
                            role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                            contains: {
                                id: '8b1810d05cb544ad86195475738b9837'
                                key: {
                                    name: 'x_temp3_corppass.auditor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'ccac81ad6f7040bf8d46b2b956b11f6d'
                        key: {
                            sys_ui_action: 'aa0a9731b67e4932b9b0193f1861ab6b'
                            sys_user_role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'cd767632bd284fd7a720624a7f54ef1d'
                        key: {
                            name: 'x_temp3_corppass_request'
                            caption: 'Notes & Activity'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ceb5f598a12a4e4e8e9b1072aba98aa3'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'role_assigned_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cfda8b063cbd4883a70f86f9103b9bf2'
                        key: {
                            sys_ui_section: {
                                id: '9c32ef39541645fea659f3e7096fd68d'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    caption: 'Fulfillment Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'd00c32d58ff7483f806083b732e0fe62'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: 'ad3ead95f3e74123954b90f901743ef1'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Require raw FIN / NRIC while request is Open'
                                }
                            }
                            field: 'fin_nric'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'd06c0781d7894d37a25b56c09a1d1e81'
                        key: {
                            test_suite: '5bb297133c0b42d585432b8f692d98a9'
                            test: '894b0470346e4392b1d5440828e36813'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd074aa4ad43345768959290cdf279d5b'
                        key: {
                            document_key: '834a016f5417479abe8501e689ed4927'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd27b4deef1604cd7a243c024a951d486'
                        key: {
                            name: 'x_temp3_corppass_task'
                            element: 'fulfillment_notes'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'd3f79ca4205448cbbf9b0f7e23015ca8'
                        key: {
                            ui_policy: {
                                id: '77ce80202330469c9bde8d698a6df1fc'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Lock core fields and hide raw FIN / NRIC once request is Complete or Rejected'
                                }
                            }
                            field: 'requested_for'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd5203c60f1de4d1f85581f4135ea01ee'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'd52df513f02f4698b5d6a0006af6331c'
                        key: {
                            test_suite: '5bb297133c0b42d585432b8f692d98a9'
                            test: 'a80683f25eff47e588b05fbc749c85e5'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd59f09c81b8c463e91291826f13e6b4a'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'document_type'
                            value: 'identity_proof'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd5eb37cc722f481d9b1505fdb3042c18'
                        key: {
                            document_key: 'b255c81251074974a2734fafc8994424'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'd60b72457123425c84c95029dd57bd6c'
                        key: {
                            name: 'x_temp3_corppass_request'
                            caption: 'Corporate Pass Request'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'd65c059177c34e9bb65306ca5c7e1f58'
                        key: {
                            name: 'x_temp3_corppass_document'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd67681c265564fa18f9330efbaa11eb5'
                        key: {
                            sys_ui_section: {
                                id: '9c32ef39541645fea659f3e7096fd68d'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    caption: 'Fulfillment Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '9'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: 'd6ef1d5919e24f0599ec1f718ad7c367'
                        key: {
                            dashboard: '17dbcbc444e348edbfd54bfd28fc5e15'
                            dashboard_tab: 'dbe6a92e6c7e4d41ad1eb51bb6961ac4'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd770c15bb896402cb286eb18f044c1b5'
                        key: {
                            sys_security_acl: '77e0e501334e426191a1f7f6159a4242'
                            sys_user_role: {
                                id: '7559bdccddae46d9acd4428a44ae28f6'
                                key: {
                                    name: 'x_temp3_corppass.fulfiller'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'd78f464a51c54be7bc969a6c3aaf0ffd'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: '540de279027646668e9be1ddf818a0b2'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Make core fields read-only once request is Complete or Rejected'
                                }
                            }
                            field: 'justification'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'd7b2f626ed5946599dfa6120a6dad08c'
                        key: {
                            sys_ui_form: {
                                id: '9a814fa33e09477aaf0d55dc4b892a92'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'cd767632bd284fd7a720624a7f54ef1d'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Notes & Activity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd7eb0a3b259d420b8294a5802b9aa008'
                        key: {
                            document_key: '834a016f5417479abe8501e689ed4927'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd86be541dbad4778972b5a683ccd7238'
                        key: {
                            sys_security_acl: 'c99ed73489884e30abde6c3740dc9921'
                            sys_user_role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'd8a08f8c5c3c46f6ae8b29ac5eb626a1'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'document_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd977f6d4b59a40958ec8844924cd38af'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'corppass_role'
                            value: 'preparer'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd98880203bef455e94a535ced50667a5'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd9c92293c3d4440097662b482d64f91e'
                        key: {
                            document_key: '116313775d71466e963d260a6706b423'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'da5874bd24064507a0452a8654a2b8ba'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'entity_uen'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'da8ba9f8272c4587aecf748b928d0faa'
                        key: {
                            document_key: '834a016f5417479abe8501e689ed4927'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'da9e3846a5474e24b88feb637e2f471b'
                        key: {
                            ui_policy: {
                                id: '7168636c96ff4d67a6296d2e54b56bef'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Hide Corporate Pass Role on Terminate; require it on New and Change'
                                }
                            }
                            field: 'corppass_role'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'db56933e721a46d58f2630ef3e61ce4f'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'verification_status'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'dbbefabfbb5442018372bc86a3df89ee'
                        key: {
                            list_id: {
                                id: '6ba283cfcd43451a82fd8dc7f09c6a03'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'dd8e10d6e6134301b2a25f777a522737'
                        key: {
                            list_id: {
                                id: '6ba283cfcd43451a82fd8dc7f09c6a03'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assignment_group'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'de1c8dfc7415427ebea111ae0a72cbd8'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'role_assigned_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'deee736fca4b4069b5872cc2ce4954ce'
                        key: {
                            document_key: '420d10ef203149658f09764ef0f3c077'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'df27789e07854b0ca17bf5f3bfc1402e'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'requested_for'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'dfa76ba117204407abbfe8987394413f'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: '540de279027646668e9be1ddf818a0b2'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Make core fields read-only once request is Complete or Rejected'
                                }
                            }
                            field: 'entity_uen'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'dfec0b40608143cdb106cf18c1074492'
                        key: {
                            sys_security_acl: 'a1b519a6070d46ccbc477fecfea478c4'
                            sys_user_role: {
                                id: '66f10845f2c24a52b1196941e951d23b'
                                key: {
                                    name: 'x_temp3_corppass.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e0946ff07a4b427a87c1cdd1b3009f7c'
                        key: {
                            document_key: '262e5960846f4998979558941ac0311f'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e14172f02c154f0e9eb0321df5a67873'
                        key: {
                            document_key: 'cc709e044e8a4e4b85799923bac7e843'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e15e8353f45344cabf72705ae8d8b95f'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'justification'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e1ab155a244f4d069e10f24d75902d97'
                        key: {
                            document_key: 'e3e37f9b8ec14a8c9ece26a51c59342d'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e2d064efa4c049339a822b1f09aae386'
                        key: {
                            list_id: {
                                id: '2b1371ad6908435f8c2ee511ab9c043b'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'e30d94ad4e0a4164bb34e68dda69a4ea'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: '540de279027646668e9be1ddf818a0b2'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Make core fields read-only once request is Complete or Rejected'
                                }
                            }
                            field: 'fin_nric'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'e34016b997fb40b3b93a6db38a52d43f'
                        key: {
                            id: 'e3e37f9b8ec14a8c9ece26a51c59342d'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'e4a710edcf78455484b90a3594eaaffc'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: '540de279027646668e9be1ddf818a0b2'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Make core fields read-only once request is Complete or Rejected'
                                }
                            }
                            field: 'pass_status'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e5218ea92b494850b556d43606607f5d'
                        key: {
                            document_key: '116313775d71466e963d260a6706b423'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e5325c5906ae444fad52ca43450c3ad4'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'document_type'
                            value: 'termination_notice'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e749ab07dce24216a49afc5b49ea067d'
                        key: {
                            sys_ui_section: {
                                id: '9c32ef39541645fea659f3e7096fd68d'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    caption: 'Fulfillment Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e8d717ab80b640a89baf3bb554c99bc3'
                        key: {
                            sys_ui_section: {
                                id: '7a917560834e46f0adc158e799f19b66'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Activation & Role Assignment Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'e90298d5d902489c86cd95008d40e88f'
                        key: {
                            id: '146fceade5f645a784c7cbee5e227cbd'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ea2f316b22784bc293f1fe19d10cd0d1'
                        key: {
                            sys_security_acl: '7f0e2454b0da4abc9de2711016b8458e'
                            sys_user_role: {
                                id: 'c2f6131b72334df086a165b6e8ac8df1'
                                key: {
                                    name: 'x_temp3_corppass.approver'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'ea5245e29d2c4ee38bfebe9d7424cd9d'
                        key: {
                            id: 'b255c81251074974a2734fafc8994424'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: 'eae448eca469418d85ec4245f55211de'
                        key: {
                            dashboard: '17dbcbc444e348edbfd54bfd28fc5e15'
                            user: 'NULL'
                            group: 'NULL'
                            role: 'x_temp3_corppass.approver'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ec64c7695b8b420ea6738938b407b706'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'edbd9d2ae2374ff0a88748aeeae2965b'
                        key: {
                            id: '127a9d9dbd13458da6db6ab42406a60b'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'eded13fe5023443397623f9c8dcef397'
                        key: {
                            name: 'x_temp3_corppass_task'
                            element: 'task_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'edfe9a6aaf1f40239542d736348e9912'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'verified_by'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ee8206fa140b4872a7abf06900f15b34'
                        key: {
                            sys_security_acl: '1c9ac2168ae6421091d810a97eda8d16'
                            sys_user_role: {
                                id: '66f10845f2c24a52b1196941e951d23b'
                                key: {
                                    name: 'x_temp3_corppass.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ef21eefef1f14db7b0ca3f7c29fae51b'
                        key: {
                            document_key: '262e5960846f4998979558941ac0311f'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'ef85d2b4000b4410b92b4664efce24d6'
                        key: {
                            sys_ui_action: 'a3372680b3034b899ab5d6e1412417c1'
                            sys_user_role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f0888c1e6eb04c4aa0f4ed1b5692607e'
                        key: {
                            sys_ui_section: {
                                id: '7a917560834e46f0adc158e799f19b66'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Activation & Role Assignment Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activated_by'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f0b8ee8d9f8d4547b90d07e1fca40ad6'
                        key: {
                            document_key: 'bce4eaf41a80483e9cc8489de2d08bb8'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f2f714d979fe44a787b4b875299ed48f'
                        key: {
                            name: 'x_temp3_corppass_document'
                            element: 'document_type'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f36f0749d1ce416497604c8de8b2905e'
                        key: {
                            list_id: {
                                id: '2b1371ad6908435f8c2ee511ab9c043b'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f4d0414227744b5d9dd8b8c72536f9a8'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'justification'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f511ef9f53d04766902a16a678060495'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'role_assigned_on'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f5f61f8364994a3aaa2866d2d73d5547'
                        key: {
                            document_key: '127a9d9dbd13458da6db6ab42406a60b'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f77a78f5606148eaaf2d5357af0f2c98'
                        key: {
                            document_key: '63e42867a7c14e36a499c07fe4a3f70a'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f7ec2e35eb28416bafb3dc47b46be2cf'
                        key: {
                            document_key: '146fceade5f645a784c7cbee5e227cbd'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f818ad7b81dc488b831cad4812fcc260'
                        key: {
                            document_key: 'a5775287ff9645cea1903dcb9d7ffcb9'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f975d9cb8efa437b8abca719c790eb57'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'request_type'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'faf02c3497ba4b80afa38dffcfc8c223'
                        key: {
                            id: 'a5775287ff9645cea1903dcb9d7ffcb9'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fb18e614f26a46aea24e7ff0e48b192d'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'justification'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fb4bccb8030f423aa218be35530b50f4'
                        key: {
                            sys_security_acl: '670bf6726b644865813b99af4d8caea7'
                            sys_user_role: {
                                id: '66f10845f2c24a52b1196941e951d23b'
                                key: {
                                    name: 'x_temp3_corppass.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'fb5a3020a39a409f8642340837e25429'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: '540de279027646668e9be1ddf818a0b2'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Make core fields read-only once request is Complete or Rejected'
                                }
                            }
                            field: 'short_description'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'fbab037ecbfb43858f8cb35d0935fa68'
                        key: {
                            id: '116313775d71466e963d260a6706b423'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'fc3a6609480b4e0b8fb184ed33c69017'
                        key: {
                            sys_ui_form: {
                                id: '9a814fa33e09477aaf0d55dc4b892a92'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fd5625c0035b4c7086cf13a9ea894abe'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd60b72457123425c84c95029dd57bd6c'
                                key: {
                                    name: 'x_temp3_corppass_request'
                                    caption: 'Corporate Pass Request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assignment_group'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fd7dd38d27904798b5401a5fcc069954'
                        key: {
                            sys_security_acl: '4a62b3d127a24de5b3da0e1463b42435'
                            sys_user_role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'fd80f323ba66488caed5d995c29c590d'
                        key: {
                            id: '63e42867a7c14e36a499c07fe4a3f70a'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'fd820dd58afb4bb2a37751a9f8fc12d5'
                        deleted: true
                        key: {
                            ui_policy: {
                                id: '764aeec3605d4870bb570fe94f34e62d'
                                key: {
                                    table: 'x_temp3_corppass_request'
                                    short_description: 'Require Corporate Pass Role for New and Change requests; hide on Terminate'
                                }
                            }
                            field: 'corppass_role'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fde2e429a62f429293dad71d509b99a2'
                        key: {
                            sys_ui_section: {
                                id: '9c32ef39541645fea659f3e7096fd68d'
                                key: {
                                    name: 'x_temp3_corppass_task'
                                    caption: 'Fulfillment Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assignment_group'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fe3eab73dbca41388d6c70e60558940d'
                        key: {
                            name: 'x_temp3_corppass_request'
                            element: 'pass_status'
                            value: 'complete'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'ff0667f771ac4967b187540f664794d2'
                        key: {
                            sys_ui_action: '6b1b9d3275a94d21b8fd0edbe6bf2576'
                            sys_user_role: {
                                id: 'b72103c5bf184474985bb2aaafa006bd'
                                key: {
                                    name: 'x_temp3_corppass.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'fff438c62c2045b88f6e65c736a98179'
                        key: {
                            name: 'x_temp3_corppass_document'
                        }
                    },
                ]
            }
        }
    }
}

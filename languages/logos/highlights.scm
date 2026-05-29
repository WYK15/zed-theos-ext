(preproc_directive) @preproc
(comment) @comment
(string) @string
(number) @number

(config_directive) @keyword
(hook_directive) @keyword
(hookf_directive) @keyword
(group_directive) @keyword
(subclass_directive) @keyword
(property_directive) @keyword
(new_directive) @keyword
(end_directive) @keyword
(ctor_directive) @keyword
(dtor_directive) @keyword

(orig_expression) @function.builtin
(init_expression) @function.builtin
(class_expression) @function.builtin

(hook_directive name: (identifier) @type)
(group_directive name: (identifier) @type)
(subclass_directive name: (identifier) @type)
(subclass_directive superclass: (identifier) @type)
(method_definition selector: (selector) @function.method)
(function_like_statement name: (identifier) @function)

(operator) @operator
(identifier) @variable

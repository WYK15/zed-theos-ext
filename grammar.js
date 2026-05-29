const logosDirective = (name) => token(seq("%", name));

module.exports = grammar({
  name: "logos",

  extras: ($) => [/\s/, $.comment],

  word: ($) => $.identifier,

  rules: {
    source_file: ($) => repeat($._statement),

    _statement: ($) =>
      choice(
        $.preproc_directive,
        $.config_directive,
        $.hook_directive,
        $.hookf_directive,
        $.group_directive,
        $.subclass_directive,
        $.property_directive,
        $.new_directive,
        $.ctor_directive,
        $.dtor_directive,
        $.init_expression,
        $.class_expression,
        $.orig_expression,
        $.end_directive,
        $.method_definition,
        $.function_like_statement,
        $.block,
        $.string,
        $.number,
        $.identifier,
        $._punctuation,
        $._generic_token
      ),

    preproc_directive: (_) => token(seq("#", /[^\n]*/)),

    config_directive: ($) =>
      seq(logosDirective("config"), optional($.directive_arguments), optional(";")),

    hook_directive: ($) =>
      seq(
        logosDirective("hook"),
        field("name", $.identifier),
        optional($.directive_arguments),
        optional(";")
      ),

    hookf_directive: ($) =>
      seq(
        logosDirective("hookf"),
        optional($.type_annotation),
        field("name", $.identifier),
        optional($.directive_arguments),
        optional(";")
      ),

    group_directive: ($) =>
      seq(logosDirective("group"), field("name", $.identifier), optional(";")),

    subclass_directive: ($) =>
      seq(
        logosDirective("subclass"),
        field("name", $.identifier),
        optional(seq(":", field("superclass", $.identifier))),
        optional(";")
      ),

    property_directive: ($) =>
      seq(
        logosDirective("property"),
        optional($.directive_arguments),
        optional($.property_signature),
        optional(";")
      ),

    new_directive: (_) => seq(logosDirective("new"), optional(";")),

    end_directive: (_) => seq(logosDirective("end"), optional(";")),

    ctor_directive: ($) =>
      choice(
        seq(logosDirective("ctor"), $.block, optional(";")),
        seq(logosDirective("ctor"), ";")
      ),

    dtor_directive: ($) =>
      choice(
        seq(logosDirective("dtor"), $.block, optional(";")),
        seq(logosDirective("dtor"), ";")
      ),

    init_expression: ($) => seq(logosDirective("init"), optional($.directive_arguments), optional(";")),

    class_expression: ($) => seq(logosDirective("c"), $.directive_arguments),

    orig_expression: ($) => seq(logosDirective("orig"), optional($.directive_arguments), optional(";")),

    method_definition: ($) =>
      seq(
        field("scope", choice("-", "+")),
        optional($.type_annotation),
        field("selector", $.selector),
        repeat(choice($.selector, $.type_annotation, $.identifier, "*")),
        $.block
      ),

    function_like_statement: ($) =>
      seq(field("name", $.identifier), $.directive_arguments, optional(";")),

    block: ($) => seq("{", repeat($._statement), "}"),

    directive_arguments: ($) =>
      seq("(", repeat(choice($.string, $.number, $.identifier, $.operator, $._punctuation, $._generic_token)), ")"),

    type_annotation: ($) =>
      seq("(", repeat1(choice($.identifier, $.operator, "*", $._punctuation, $._generic_token)), ")"),

    property_signature: (_) => token(/[A-Za-z_][^\n;{}]*/),

    selector: (_) => token(/[A-Za-z_][A-Za-z0-9_]*:?/),

    identifier: (_) => token(/[A-Za-z_][A-Za-z0-9_]*/),

    number: (_) => token(choice(/0x[0-9A-Fa-f]+/, /\d+(\.\d+)?/)),

    string: (_) =>
      choice(
        token(seq("@\"", repeat(choice(/[^"\\]+/, /\\./)), "\"")),
        token(seq("\"", repeat(choice(/[^"\\]+/, /\\./)), "\"")),
        token(seq("'", repeat(choice(/[^'\\]+/, /\\./)), "'"))
      ),

    operator: (_) => token(choice("=", "==", "!=", "<=", ">=", "->", "=>", "+", "-", "*", "/", "%", "!", "&", "|", "^", "~", ".", ":")),

    comment: (_) => token(choice(seq("//", /[^\n]*/), seq("/*", /[^*]*\*+([^/*][^*]*\*+)*/, "/"))),

    _punctuation: (_) => token(choice(";", ",", "[", "]")),

    _generic_token: (_) => token(/[^%@\s{}()\[\];,'"0-9A-Za-z_]+/),
  },
});

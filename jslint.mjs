// #!/usr/bin/env node
// JSLint

// The Unlicense
//
// This is free and unencumbered software released into the public domain.
//
// Anyone is free to copy, modify, publish, use, compile, sell, or
// distribute this software, either in source code form or as a compiled
// binary, for any purpose, commercial or non-commercial, and by any
// means.
//
// In jurisdictions that recognize copyright laws, the author or authors
// of this software dedicate any and all copyright interest in the
// software to the public domain. We make this dedication for the benefit
// of the public at large and to the detriment of our heirs and
// successors. We intend this dedication to be an overt act of
// relinquishment in perpetuity of all present and future rights to this
// software under copyright law.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
// EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
// IN NO EVENT SHALL THE AUTHORS BE LIABLE FOR ANY CLAIM, DAMAGES OR
// OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE,
// ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
// OTHER DEALINGS IN THE SOFTWARE.


// jslint(source, option_dict, global_list) is a function that takes 3
// arguments. The second two arguments are optional.

//      source          A text to analyze.
//      option_dict     An object whose keys correspond to option names.
//      global_list     An array of strings containing global variables that
//                      the file is allowed readonly access.

// jslint returns an object containing its results. The object contains a lot
// of valuable information. It can be used to generate reports. The object
// contains:

//      directives: an array of directive comment tokens.
//      edition: the version of JSLint that did the analysis.
//      exports: the names exported from the module.
//      froms: an array of strings representing each of the imports.
//      functions: an array of objects that represent all functions
//              declared in the file.
//      global: an object representing the global object. Its .context property
//              is an object containing a property for each global variable.
//      id: "(JSLint)"
//      json: true if the file is a JSON text.
//      lines: an array of strings, the source.
//      module: true if an import or export statement was used.
//      ok: true if no warnings were generated. This is what you want.
//      option: the option argument.
//      property: a property object.
//      stop: true if JSLint was unable to finish. You don't want this.
//      tokens: an array of objects representing the tokens in the file.
//      tree: the token objects arranged in a tree.
//      warnings: an array of warning objects. A warning object can contain:
//          name: "JSLintError"
//          column: A column number in the file.
//          line: A line number in the file.
//          code: A warning code string.
//          message: The warning message string.
//          a: Exhibit A.
//          b: Exhibit B.
//          c: Exhibit C.
//          d: Exhibit D.

// jslint works in several phases. In any of these phases, errors might be
// found. Sometimes JSLint is able to recover from an error and continue
// parsing. In some cases, it cannot and will stop early. If that should happen,
// repair your code and try again.

// Phases:

// PHASE 1. Split <source> by newlines into <line_list>.
// PHASE 2. Lex <line_list> into <token_list>.
// PHASE 3. Parse <token_list> into <token_tree> using the Pratt-parser.
// PHASE 4. Walk <token_tree>, traversing all nodes of the tree. It is a
//          recursive traversal. Each node may be processed on the way down
//          (preaction) and on the way up (postaction).
// PHASE 5. Check whitespace between tokens in <token_list>.

// jslint can also examine JSON text. It decides that a file is JSON text if
// the first token is "[" or "{". Processing of JSON text is much simpler than
// the processing of JavaScript programs. Only the first three phases are
// required.

// WARNING: JSLint will hurt your feelings.

/*jslint beta, node, trace*/
/*property
    JSLINT_BETA,
    NODE_V8_COVERAGE,
    alive,
    all,
    argv,
    arity,
    artifact,
    assertErrorThrownAsync,
    assertJsonEqual,
    assertOrThrow,
    assign,
    assigned,
    assignment,
    async,
    at,
    autofix,
    autofixed,
    beta,
    bitwise,
    block,
    block_list,
    block_stack,
    browser,
    catch,
    char,
    children,
    clear,
    closer,
    closure,
    code,
    column,
    concat,
    consoleError,
    console_error,
    console_log,
    constant,
    context,
    context_report,
    convert,
    count,
    coverageDir,
    create,
    cwd,
    debugInline,
    default,
    delta,
    describe,
    description,
    devel,
    directive,
    directive_ignore_line,
    directive_list,
    directives,
    dirname,
    disrupt,
    dot,
    dot_depth,
    edition,
    elem_list,
    ellipsis,
    else,
    end,
    endOffset,
    endsWith,
    entries,
    env,
    err,
    error,
    eval,
    every,
    example_list,
    excludeList,
    exec,
    execArgv,
    exit,
    exitCode,
    export_dict,
    exports,
    expression,
    extra,
    fart,
    file,
    fileList,
    fileURLToPath,
    filter,
    finally,
    find,
    flag,
    floor,
    forEach,
    for_init,
    for_loop,
    for_of,
    for_semicolon,
    formatted_message,
    freeze,
    from,
    froms,
    fsWriteFileWithParents,
    fud_stmt,
    functionName,
    function_body,
    function_list,
    function_stack,
    functions,
    get,
    getset,
    github_repo,
    globExclude,
    global,
    global_dict,
    global_list,
    holeList,
    htmlEscape,
    id,
    identifier,
    ignoreLine,
    import,
    import_list,
    import_meta_url,
    includeList,
    includes,
    indent2,
    index,
    indexOf,
    isArray,
    isBlockCoverage,
    isHole,
    isNaN,
    is_equal,
    is_operand,
    is_weird,
    itList,
    join,
    jslint,
    jslint_apidoc,
    jslint_charset_ascii,
    jslint_cli,
    jslint_edition,
    jslint_phase1_split,
    jslint_phase2_lex,
    jslint_phase3_parse,
    jslint_phase4_walk,
    jslint_phase5_whitage,
    jslint_phase6_autofix,
    jslint_report,
    json,
    jstestDescribe,
    jstestIt,
    keys,
    label_break,
    label_name,
    lbp,
    led_infix,
    length,
    level,
    line,
    lineList,
    line_list,
    line_offset,
    line_source,
    lines,
    linesCovered,
    linesTotal,
    log,
    long,
    loop,
    map,
    margin,
    match,
    max,
    message,
    meta,
    method,
    min,
    mkdir,
    modeCoverageIgnoreFile,
    modeIndex,
    mode_cli,
    mode_conditional,
    mode_json,
    mode_module,
    mode_noop,
    mode_property,
    mode_shebang,
    mode_stop,
    module,
    moduleFsInit,
    moduleName,
    module_list,
    name,
    name_alias,
    name_list,
    name_only,
    node,
    nomen,
    noop,
    now,
    npm_config_mode_test_filter,
    nr,
    nud_prefix,
    objectDeepCopyWithKeysSorted,
    ok,
    on,
    open,
    opening,
    operator,
    option,
    option_dict,
    optional,
    order,
    package_name,
    padEnd,
    padStart,
    parameter_count,
    parameter_rest,
    parentIi,
    parse,
    parseInt,
    pass,
    pathname,
    pathnameList,
    platform,
    pop,
    printed,
    processArgv,
    process_argv,
    process_env,
    process_exit,
    promises,
    property,
    property_dict,
    push,
    quote,
    ranges,
    readFile,
    readdir,
    readonly,
    recursive,
    reduce,
    repeat,
    replace,
    replaceAll,
    resolve,
    result,
    reverse,
    rgx,
    role,
    round,
    scope_block,
    scope_block_pop,
    scope_block_push,
    scope_declared,
    scope_function,
    scope_function_pop,
    scope_function_push,
    scope_name,
    scope_report_push,
    scriptId,
    search,
    set,
    shebang,
    shell,
    shift,
    signature,
    single,
    slice,
    some,
    sort,
    source,
    spawn,
    splice,
    split,
    stack,
    stack_trace,
    start,
    startOffset,
    startsWith,
    statement,
    status,
    stdio,
    stop,
    stop_at,
    stringify,
    subscript,
    suffix,
    suffix_file,
    switch,
    syntax_dict,
    tenure,
    test,
    testFunction,
    test_internal_error,
    test_unknown_warning_code,
    text,
    this,
    thru,
    toFixed,
    toLocaleString,
    toLowerCase,
    toString,
    token,
    token_global,
    token_list,
    token_nxt,
    token_tree,
    tokens,
    trace,
    tree,
    trim,
    trimEnd,
    trimStart,
    try,
    type,
    unlink,
    unordered,
    unshift,
    url,
    used,
    v8CoverageListMerge,
    v8CoverageReportCreate,
    value,
    values,
    variable,
    variable_prv,
    version,
    versions,
    warn,
    warn_at,
    warning,
    warning_list,
    warning_list_untagged,
    warnings,
    white,
    wrapped,
    writeFile
*/

// init debugInline
const debugInline = (function () {
    let consoleError = Object;
    function debug(...argList) {

// This function will print <argList> to stderr and then return <argList>[0].

        consoleError("\n\ndebugInline");
        consoleError(...argList);
        consoleError("\n");
        if (consoleError === Object) {
            consoleError = console.error;
        }
        return argList[0];
    }
    return debug;
}());
debugInline(); // coverage-hack

const jslint_autofix_warning_list = [ //jslint-ignore-line
    "expected_a_at_b_c",
    "expected_a_at_end",
    "expected_line_break_a_b",
    "expected_space_a_b",
    "unexpected_space_a_b",

// PR-511 - jslint-autofix - Warning 'too_long' no longer blocks autofix.

    "too_long"
];
const jslint_charset_ascii = (
    "\u0000\u0001\u0002\u0003\u0004\u0005\u0006\u0007" +
    "\b\t\n\u000b\f\r\u000e\u000f" +
    "\u0010\u0011\u0012\u0013\u0014\u0015\u0016\u0017" +
    "\u0018\u0019\u001a\u001b\u001c\u001d\u001e\u001f" +
    " !\"#$%&'()*+,-./0123456789:;<=>?" +
    "@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_" +
    "`abcdefghijklmnopqrstuvwxyz{|}~\u007f"
);
const jslint_edition = "v2026.11.29";
const jslint_fudge = 1;                 // Fudge starting line and starting
                                        // ... column to 1.
const jslint_global_dict_all = {
/*jslint-disable*/

// Assign global browser variables to global_dict.

    "browser": {
        "CharacterData": true,
        "DocumentType": true,
        "Element": true,
        "FileReader": true,
        "FontFace": true,
        "IntersectionObserver": true,
        "MutationObserver": true,
        "WebAssembly": true,
        "Worker": true,
        "XMLHttpRequest": true,
        "caches": false,
        "document": true,
        "history": false,
        "indexedDB": true,
        "location": true,
        "name": false,
        "postMessage": true,
        "screen": false,
        "window": true
    },

// https://docs.couchdb.org/en/stable/query-server/javascript.html#javascript

    "couch": {
        "emit": true,
        "getRow": true,
        "isArray": true,
        "log": true,
        "provides": true,
        "registerType": true,
        "require": true,
        "send": true,
        "start": true,
        "sum": true,
        "toJSON": true
    },
    "devel": {
        "alert": true,
        "confirm": true,
        "console": true,
        "prompt": true
    },

// These are the globals that are provided by the language standard.
// Assign global ECMAScript variables to global_dict.

    "ecma": {
        "ShadowRealm": true,
        "eval": true,
        "import": true
    },

// Assign global Node.js variables to global_dict.

    "node": {
        "__dirname": true,
        "__filename": true
    },

// sh jslint_ci.sh shCiJslintGlobalDictAllFetch

// jslint_global_dict_all - auto-generated - start.

    "ecma_auto": {
        "AggregateError": true,
        "Array": true,
        "ArrayBuffer": true,
        "AsyncDisposableStack": true,
        "AsyncFunction": true,
        "AsyncGenerator": true,
        "AsyncGeneratorFunction": true,
        "AsyncIterator": true,
        "Atomics": true,
        "BigInt": true,
        "BigInt64Array": true,
        "BigUint64Array": true,
        "Boolean": true,
        "DataView": true,
        "Date": true,
        "DisposableStack": true,
        "Error": true,
        "EvalError": true,
        "FinalizationRegistry": true,
        "Float16Array": true,
        "Float32Array": true,
        "Float64Array": true,
        "Function": true,
        "Generator": true,
        "GeneratorFunction": true,
        "Infinity": true,
        "Int16Array": true,
        "Int32Array": true,
        "Int8Array": true,
        "InternalError": false,
        "Intl": true,
        "Iterator": true,
        "JSON": true,
        "Map": true,
        "Math": true,
        "NaN": true,
        "Number": true,
        "Object": true,
        "Promise": true,
        "Proxy": true,
        "RangeError": true,
        "ReferenceError": true,
        "Reflect": true,
        "RegExp": true,
        "Set": true,
        "SharedArrayBuffer": true,
        "String": true,
        "SuppressedError": true,
        "Symbol": true,
        "SyntaxError": true,
        "Temporal": true,
        "TypeError": true,
        "TypedArray": true,
        "URIError": true,
        "Uint16Array": true,
        "Uint32Array": true,
        "Uint8Array": true,
        "Uint8ClampedArray": true,
        "WeakMap": true,
        "WeakRef": true,
        "WeakSet": true,
        "decodeURI": true,
        "decodeURIComponent": true,
        "encodeURI": true,
        "encodeURIComponent": true,
        "escape": false,
        "globalThis": true,
        "isFinite": true,
        "isNaN": true,
        "parseFloat": true,
        "parseInt": true,
        "undefined": true,
        "unescape": false
    },
    "node_auto": {
        "AbortController":              "node brow",
        "AbortSignal":                  "node brow",
        "Blob":                         "node brow",
        "BroadcastChannel":             "node brow",
        "Buffer":                       "node ----",
        "ByteLengthQueuingStrategy":    "node brow",
        "CloseEvent":                   "node brow",
        "CompressionStream":            "node brow",
        "CountQueuingStrategy":         "node brow",
        "Crypto":                       "node brow",
        "CryptoKey":                    "node brow",
        "CustomEvent":                  "node brow",
        "DOMException":                 "node brow",
        "DecompressionStream":          "node brow",
        "Event":                        "node brow",
        "EventSource":                  "node brow",
        "EventTarget":                  "node brow",
        "File":                         "node brow",
        "FormData":                     "node brow",
        "Headers":                      "node brow",
        "MessageChannel":               "node brow",
        "MessageEvent":                 "node brow",
        "MessagePort":                  "node brow",
        "Navigator":                    "node brow",
        "PerformanceEntry":             "node brow",
        "PerformanceMark":              "node brow",
        "PerformanceMeasure":           "node brow",
        "PerformanceObserver":          "node brow",
        "PerformanceObserverEntryList": "node brow",
        "PerformanceResourceTiming":    "node brow",
        "ReadableByteStreamController": "node brow",
        "ReadableStream":               "node brow",
        "ReadableStreamBYOBReader":     "node brow",
        "ReadableStreamBYOBRequest":    "node brow",
        "ReadableStreamDefaultController": "node brow",
        "ReadableStreamDefaultReader":  "node brow",
        "Request":                      "node brow",
        "Response":                     "node brow",
        "Storage":                      "node brow",
        "SubtleCrypto":                 "node brow",
        "TextDecoder":                  "node brow",
        "TextDecoderStream":            "node brow",
        "TextEncoder":                  "node brow",
        "TextEncoderStream":            "node brow",
        "TransformStream":              "node brow",
        "TransformStreamDefaultController": "node brow",
        "URL":                          "node brow",
        "URLPattern":                   "node brow",
        "URLSearchParams":              "node brow",
        "WebAssembly":                  "node ----",
        "WebSocket":                    "node brow",
        "WritableStream":               "node brow",
        "WritableStreamDefaultController": "node brow",
        "WritableStreamDefaultWriter":  "node brow",
        "__dirname":                    "node ----",
        "__filename":                   "node ----",
        "atob":                         "---- ----",
        "btoa":                         "---- ----",
        "clearImmediate":               "node ----",
        "clearInterval":                "node brow",
        "clearTimeout":                 "node brow",
        "console":                      "node brow",
        "crypto":                       "node brow",
        "exports":                      "node ----",
        "fetch":                        "node brow",
        "global":                       "node ----",
        "localStorage":                 "node brow",
        "module":                       "node ----",
        "navigator":                    "node brow",
        "performance":                  "node brow",
        "process":                      "node ----",
        "queueMicrotask":               "node brow",
        "require":                      "node ----",
        "sessionStorage":               "node brow",
        "setImmediate":                 "node ----",
        "setInterval":                  "node brow",
        "setTimeout":                   "node brow",
        "structuredClone":              "node brow"
    }

// jslint_global_dict_all - auto-generated - end.

/*jslint-enable*/
};
const jslint_rgx_cap = (
    /^[A-Z]/
);
const jslint_rgx_crlf = (
    /\n|\r\n?/
);
const jslint_rgx_digits_bits = (
    /^[01_]*/
);
const jslint_rgx_digits_decimals = (
    /^[0-9_]*/
);
const jslint_rgx_digits_hexs = (
    /^[0-9A-F_]*/i
);
const jslint_rgx_digits_octals = (
    /^[0-7_]*/
);
const jslint_rgx_directive = (
    /^(jslint|property|global)\s+?(\S.*?)$/
);
const jslint_rgx_directive_part = (
    /([a-zA-Z$_][a-zA-Z0-9$_]*)(?::\s*(true|false))?,?\s*|$/g
);
const jslint_rgx_identifier = (
    /^([a-zA-Z_$][a-zA-Z0-9_$]*)$/
);
const jslint_rgx_json_number = (

// https://datatracker.ietf.org/doc/html/rfc7159#section-6
// number = [ minus ] int [ frac ] [ exp ]

    /^-?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][\-+]?\d+)?$/
);
const jslint_rgx_mega = (

// Vim-hack - vim-editor has trouble parsing naked '`' in regexp

    /[\u0060\\]|\$\{/
);
const jslint_rgx_module = (
    /^[a-zA-Z0-9_$:.@\-\/]+$/
);
const jslint_rgx_numeric_separator_illegal = (
    /__|_$|_n$/m
);
const jslint_rgx_slash_star_or_slash = (
    /\/\*|\/$/
);
const jslint_rgx_tab = (
    /\t/g
);
const jslint_rgx_todo = (
    /\b(?:todo|TO\s?DO|HACK)\b/
);
const jslint_rgx_token = new RegExp(
    "^(" +
    "(\\s+)" +
    "|([a-zA-Z_$][a-zA-Z0-9_$]*)" +
    "|[(){}\\[\\],:;'\"~\\`]" +
    "|\\?\\?=" +
    "|\\?[?.]?" +
    "|=(?:==?|>)?" +
    "|\\.+" +

// PR-514 - Add Exponentiation-assignment-operator '**=' support.

    "|\\*(?:\\*=?|[\\/=])?" +
    "|\\/[*\\/]?" +
    "|\\+[=+]?" +
    "|-[=\\-]?" +
    "|[\\^%]=?" +
    "|&&=" +
    "|&[&=]?" +
    "|\\|\\|=" +
    "|\\|[|=]?" +
    "|>{1,3}=?" +
    "|<<?=?" +
    "|!(?:!|==?)?" +

// PR-351 - Add BigInt support.
// PR-390 - Add numeric-separator support.

    "|((?:0_?|[1-9][0-9_]*)n?)" +
    ")" +
    "(.*)$"
);
const jslint_rgx_url_search_window_jslint = (
    /[&?]window_jslint=1(?:$|&)/m
);
const jslint_rgx_weird_property = (
    /^_|\$|Sync$|_$/m
);
const jstestItRecordList = [];
let jslint_export;                      // The jslint object to be exported.
let jslint_import_meta_url = "";        // import.meta.url used by cli.
let jstestDescribeNow;                  // The describe whose body is running.
let jstestDescribePrv = "";
let jstestItCount = 0;
let jstestTimeStart;
let moduleChildProcess;
let moduleFs;
let moduleFsInitResolveList;
let modulePath;
let moduleUrl;

async function assertErrorThrownAsync(asyncFunc, regexp) {

// This function will assert calling <asyncFunc> throws an error.

    let err;
    try {
        await asyncFunc();
    } catch (errCaught) {
        err = errCaught;
    }
    assertOrThrow(err, "No error thrown.");
    assertOrThrow(
        !regexp || new RegExp(regexp).test(err.message),
        err
    );
}

function assertJsonEqual(aa, bb, message) {

// This function will assert JSON.stringify(<aa>) === JSON.stringify(<bb>).

    aa = JSON.stringify(objectDeepCopyWithKeysSorted(aa), undefined, 1);
    bb = JSON.stringify(objectDeepCopyWithKeysSorted(bb), undefined, 1);
    if (aa !== bb) {
        throw new Error(
            "\n" + aa + "\n!==\n" + bb +
            (
                typeof message === "string"
                ? " - " + message
                : message
                ? " - " + JSON.stringify(message)
                : ""
            )
        );
    }
}

function assertOrThrow(condition, message) {

// This function will throw <message> if <condition> is falsy.

    if (!condition) {
        throw (
            (!message || typeof message === "string")
            ? new Error(String(message).slice(0, 2048))
            : message
        );
    }
}

function empty() {

// The empty function produces a new empty object that inherits nothing. This is
// much better than '{}' because confusions around accidental method names like
// 'constructor' are completely avoided.

    return Object.create(null);
}

async function fsWriteFileWithParents(pathname, data) {

// This function will write <data> to <pathname> and lazy-mkdirp if necessary.

    await moduleFsInit();

// Try writing to pathname.

    try {
        await moduleFs.promises.writeFile(pathname, data);
    } catch (ignore) {

// Lazy mkdirp.

        await moduleFs.promises.mkdir(modulePath.dirname(pathname), {
            recursive: true
        });

// Retry writing to pathname.

        await moduleFs.promises.writeFile(pathname, data);
    }
    console.error("wrote file " + pathname);
}

function globExclude({
    excludeList = [],
    includeList = [],
    pathnameList = []
}) {

// This function will
// 1. Exclude pathnames in <pathnameList> that don't match glob-patterns in
//    <includeList>.
// 2. Exclude pathnames in <pathnameList> that match glob-patterns in
//    <excludeList>.

    function globAssertNotWeird(list, name) {

// This function will check if <list> of strings contain weird characters.

        [
            [
                "\n", (
                    /^.*?([\u0000-\u0007\r]).*/gm
                )
            ],
            [
                "\r", (
                    /^.*?([\n]).*/gm
                )
            ]
        ].forEach(function ([
            separator, rgx
        ]) {
            list.join(separator).replace(rgx, function (match0, char) {
                throw new Error(
                    "Weird character " +
                    JSON.stringify(char) +
                    " found in " + name + " " +
                    JSON.stringify(match0)
                );
            });
        });
    }

    function globToRegexp(pattern) {

// This function will translate glob <pattern> to javascript-regexp,
// which javascript can then use to "glob" pathnames.

        let ii = 0;
        let isClass = false;
        let strClass = "";
        let strRegex = "";
        pattern = pattern.replace((
            /\/\/+/g
        ), "/");
        pattern = pattern.replace((
            /\*\*\*+/g
        ), "**");
        pattern.replace((
            /\\\\|\\\[|\\\]|\[|\]|./g
        ), function (match0) {
            switch (match0) {
            case "[":
                if (isClass) {
                    strClass += "[";
                    return;
                }
                strClass += "\u0000";
                strRegex += "\u0000";
                isClass = true;
                return;
            case "]":
                if (isClass) {
                    isClass = false;
                    return;
                }
                strRegex += "]";
                return;
            default:
                if (isClass) {
                    strClass += match0;
                    return;
                }
                strRegex += match0;
            }
            return "";
        });
        strClass += "\u0000";

// An expression "[!...]" matches a single character, namely any character that
// is not matched by the expression obtained by removing the first '!' from it.
// (Thus, "[!a-]" matches any single character except 'a', and '-'.)

        strClass = strClass.replace((
            /\u0000!/g
        ), "\u0000^");

// One may include '-' in its literal meaning by making it the first or last
// character between the brackets.

        strClass = strClass.replace((
            /\u0000-/g
        ), "\u0000\\-");
        strClass = strClass.replace((
            /-\u0000/g
        ), "\\-\u0000");

// Escape brackets '[', ']' in character class.

        strClass = strClass.replace((
            /[\[\]]/g
        ), "\\$&");

// https://stackoverflow.com/questions/3561493
// /is-there-a-regexp-escape-function-in-javascript
// $()*+-./?[\]^{|}

        strRegex = strRegex.replace((

// Ignore [-/].

            /[$()*+.?\[\\\]\^{|}]/g
        ), "\\$&");

// Expand wildcard '**/*'.

        strRegex = strRegex.replace((
            /\\\*\\\*\/(?:\\\*)+/g
        ), ".*?");

// Expand wildcard '**'.

        strRegex = strRegex.replace((
            /(^|\/)\\\*\\\*(\/|$)/gm
        ), "$1.*?$2");

// Expand wildcard '*'.

        strRegex = strRegex.replace((
            /(?:\\\*)+/g
        ), "[^\\/]*?");

// Expand wildcard '?'.

        strRegex = strRegex.replace((
            /\\\?/g
        ), "[^\\/]");

// Expand directory-with-trailing-slash '.../'.

        strRegex = strRegex.replace((
            /\/$/gm
        ), "\\/.*?");

// Merge strClass into strRegex.

        ii = 0;
        strClass = strClass.split("\u0000");
        strRegex = strRegex.replace((
            /\u0000/g
        ), function () {
            ii += 1;
            if (strClass[ii] === "") {
                return "";
            }
            return "[" + strClass[ii] + "]";
        });

// Change strRegex from string to regexp.

        strRegex = new RegExp("^" + strRegex + "$", "gm");
        return strRegex;
    }

// Validate excludeList, includeList, pathnameList.

    globAssertNotWeird(excludeList, "pattern");
    globAssertNotWeird(includeList, "pattern");
    globAssertNotWeird(pathnameList, "pathname");

// Optimization
// Concat pathnames into a single, newline-separated string,
// whose pathnames can all be filtered with a single, regexp-pass.

    pathnameList = pathnameList.join("\n");

// 1. Exclude pathnames in <pathnameList> that don't match glob-patterns in
//    <includeList>.

    if (includeList.length > 0) {
        includeList = includeList.map(globToRegexp);
        includeList.forEach(function (pattern) {
            pathnameList = pathnameList.replace(pattern, "\u0000$&");
        });
        pathnameList = pathnameList.replace((
            /^[^\u0000].*/gm
        ), "");
        pathnameList = pathnameList.replace((
            /^\u0000+/gm
        ), "");
    }

// 2. Exclude pathnames in <pathnameList> that match glob-patterns in
//    <excludeList>.

    excludeList = excludeList.map(globToRegexp);
    excludeList.forEach(function (pattern) {
        pathnameList = pathnameList.replace(pattern, "");
    });

// Split newline-separated pathnames back to list.

    pathnameList = pathnameList.split("\n").filter(function (elem) {
        return elem;
    });
    return {
        excludeList,
        includeList,
        pathnameList
    };
}

function htmlEscape(str) {

// This function will make <str> html-safe by escaping & < >.

    return String(str)
        .replace((/&/g), "&amp;")
        .replace((/</g), "&lt;")
        .replace((/>/g), "&gt;");
}

function jslint(
    source = "",                // A text to analyze.
    option_dict = empty(),      // An object whose keys correspond to option
                                // ... names.
    global_list = []            // An array of strings containing global
                                // ... variables that the file is allowed
                                // ... readonly access.
) {

// The jslint function itself.

    const block_list = [];      // The array containing all lexical-blocks.
    const block_stack = [];     // The stack of lexical-blocks.
    const directive_list = [];  // The directive comments.
    const export_dict = empty();        // The exported names and values.
    const function_list = [];   // The array containing all functions.
    const function_stack = [];  // The stack of functions.
    const global_dict = empty();        // The object containing the global
                                        // ... declarations.
    const import_list = [];     // The array collecting all import-from strings.
    const line_list = String(   // The array containing source lines.
        "\n" + source
    ).split(jslint_rgx_crlf).map(function (line_source) {
        return {
            line_source
        };
    });
    const mode_autofix = (
        option_dict.autofix === true
        ? 256
        : Math.max(0, Number(option_dict.autofix) || 0)
    );
    const property_dict = empty();      // The object containing the tallied
                                        // ... property names.
                                // jslint functions.
    const state = empty();      // jslint state-object to be passed between
    const syntax_dict = empty();        // The object containing the parser.
    const tenure = empty();     // The predefined property registry.
    const token_global = {      // The global object; the outermost context.
        async: 0,
        context: empty(),
        finally: 0,
        from: 0,
        function_body: true,
        id: "(global)",
        level: 0,
        line: jslint_fudge,
        loop: 0,
        switch: 0,
        thru: 0,
        try: 0
    };
    const token_list = [];      // The array of tokens.
    const warning_list = [];    // The array collecting all generated warnings.
    let autofixed;              // The <source> after one autofix pass.
    let mode_stop = false;      // true if JSLint cannot finish.
    let result_autofix;         // The re-lint of <autofixed>.

// Error reportage functions:

    function artifact(the_token) {

// Return a string representing an artifact.

        the_token = the_token || state.token_nxt;
        return (
            (the_token.id === "(string)" || the_token.id === "(number)")
            ? String(the_token.value)
            : the_token.id
        );
    }

    function is_equal(aa, bb) {

// test_cause:
// ["0&&0", "is_equal", "(live)", "", 0]

// PR-510 - deadcode-confirmed - <aa> and <bb> are never the same object. Each
// call below pairs a slot of <aa> with the same slot of <bb>, and the only
// slot that can be undefined on both sides is <expression>[1] of a binary
// token. Case "`" returns before that branch, and <aa>.id !== "(" skips it.
//
// deadcode-revive - Delete case '`' below and a tagged-megastring with no
// substitution falls through to the binary branch again. Its <expression>
// holds one element, so both sides read <expression>[1] as undefined. Any
// token with fewer slots than its <arity> implies does the same.
//
// if (aa === bb) {
//     return true;
// }

        jslint_assert(!(aa === bb), `Expected !(aa === bb).`);
        if (Array.isArray(aa)) {
            return (
                Array.isArray(bb) &&
                aa.length === bb.length &&
                aa.every(function (value, index) {

// test_cause:
// ["`${0}`&&`${0}`", "is_equal", "(live)", "", 0]
// ["`${0}`&&`${1}`", "is_equal", "(live)", "", 0]

                    return is_equal(value, bb[index]);
                })
            );
        }

// PR-510 - deadcode-confirmed - If <aa> is not an array then <bb> is not one
// either. Arrays only reach <is_equal> from case "`" below, and only when
// <aa>.id === <bb>.id, so they arrive in pairs and the branch above takes both.
//
// deadcode-revive - Recurse on a slot that holds an array for some token ids
// and a single token for others, or let the backtick case run when only one
// side is a backtick.
//
// if (Array.isArray(bb)) {
//     return false;
// }

        jslint_assert(!Array.isArray(bb), `Expected !Array.isArray(bb).`);
        switch (aa.id === bb.id && aa.id) {
        case "(number)":
        case "(string)":
            return aa.value === bb.value;
        case "`":

// test_cause:
// ["aa=bb`${cc}${dd}`&&bb`${cc}${ee}`", "is_equal", "(live)", "", 0]

            return (

// PR-394 - Bugfix - Fix jslint treating megastrings bb`0` and bb`1` as equal.
// The untagged form always warns, because <post_b_and> fires on any constant.

                is_equal(aa.value, bb.value) &&

// PR-510 - Bugfix - Fix jslint treating tagged-megastrings as equal when they
// differ past the first substitution, which is all the binary branch compared.

                is_equal(aa.expression, bb.expression)
            );
        }
        if (is_weird(aa) || is_weird(bb)) {

// test_cause:
// ["aa(/./)||{}", "is_equal", "(live)", "", 0]

            return false;
        }
        if (aa.arity === bb.arity && aa.id === bb.id) {
            if (aa.id === "." || aa.id === "?.") {

// test_cause:
// ["aa.bb&&aa.bb", "is_equal", "(live)", "", 0]
// ["aa?.bb&&aa?.bb", "is_equal", "(live)", "", 0]

                return (
                    is_equal(aa.expression, bb.expression) &&
                    is_equal(aa.name, bb.name)
                );
            }
            if (aa.arity === "unary") {

// test_cause:
// ["+0&&+0", "is_equal", "(live)", "", 0]

                return is_equal(aa.expression, bb.expression);
            }
            if (aa.arity === "binary") {

// test_cause:
// ["aa[0]&&aa[0]", "is_equal", "(live)", "", 0]

                return (
                    aa.id !== "(" &&
                    is_equal(aa.expression[0], bb.expression[0]) &&
                    is_equal(aa.expression[1], bb.expression[1])
                );
            }
            if (aa.arity === "ternary") {

// test_cause:
// ["aa=(``?``:``)&&(``?``:``)", "is_equal", "(live)", "", 0]

                return (
                    is_equal(aa.expression[0], bb.expression[0]) &&
                    is_equal(aa.expression[1], bb.expression[1]) &&
                    is_equal(aa.expression[2], bb.expression[2])
                );
            }

// PR-510 - deadcode-confirmed - Nothing in this file sets <arity> to "regexp",
// and <arity> "function" is set in one place, on the "(" that opens a
// parameter list in <prefix_function>. That token is never stored in an
// <expression>, <name> or <value> slot, so <is_equal> never sees it.
//
// deadcode-revive - Compare two function expressions by recursing into their
// parameter lists, which puts that "(" on both sides. Giving any token
// <arity> "regexp" would also do it.
//
// if (aa.arity === "function" || aa.arity === "regexp") {
//     return false;
// }

            jslint_assert(
                !(aa.arity === "function" || aa.arity === "regexp"),
                `Expected !(aa.arity === "function" || aa.arity === "regexp").`
            );

// test_cause:
// ["undefined&&undefined", "is_equal", "(live)", "", 0]

            return true;
        }

// test_cause:
// ["null&&undefined", "is_equal", "(live)", "", 0]

        return false;
    }

    function is_weird(thing) {
        switch (thing.id) {
        case "(regexp)":
            return true;
        case "=>":
            return true;
        case "[":
            return thing.arity === "unary";
        case "function":
            return true;
        case "{":
            return true;
        default:
            return false;
        }
    }

    function scope_block_pop() {
        jslint_assert(
            block_stack.length > 1,
            `block_stack.length=${block_stack.length}`
        );
        block_stack.shift();
        return block_stack[0];
    }

    function scope_block_push(value, list_push) {
        if (!value.context) {
            value.context = empty();
        }
        block_stack.unshift(value);
        if (list_push) {
            block_list.push(value);
        }
        return value;
    }

    function scope_function_pop() {
        jslint_assert(
            function_stack.length > 1,
            `function_stack.length=${function_stack.length}`
        );
        function_stack.shift();
        return function_stack[0];
    }

    function scope_function_push(value, list_push) {
        function_stack.unshift(value);
        if (list_push) {
            function_list.push(value);
        }
        return value;
    }

    function scope_report_push(the_function, name) {

// PR-516 - Bugfix - This function will push <name> to what <jslint_report>
// lists for <the_function>, which are the names it declares and the outer
// names it uses. An own 'bb' and an outer 'bb' are two entries.

        if (the_function.scope_name === name.scope_declared) {

// PR-516 - A function using its own name from <scope_name> lists it nowhere,
// though a nested function using it lists it as outer.

// test_cause:
// ["aa=function bb(){return bb;}", "scope_report_push", "(live)", "", 0]

            return;
        }
        the_function.context_report ??= [];
        the_function.context_report.push(name);
    }

    function stop(code, the_token, a, b, c, d) {

// Similar to warn and stop_at. If the token already had a warning, that
// warning will be replaced with this new one. It is likely that the stopping
// warning will be the more meaningful.

        the_token = the_token || state.token_nxt;
        delete the_token.warning;
        throw warn(code, the_token, a, b, c, d);
    }

    function stop_at(code, line, column, a, b, c, d) {

// Same as warn_at, except that it stops the analysis.

        throw warn_at(code, line, column, a, b, c, d);
    }

    function warn(code, the_token, a, b, c, d) {

// Same as warn_at, except the warning will be associated with a specific token.
// If there is already a warning on this token, suppress the new one. It is
// likely that the first warning will be the most meaningful.

        let the_warning;
        the_token = the_token || state.token_nxt;
        the_warning = warn_at(
            code,
            the_token.line,
            the_token.from,
            a || artifact(the_token),
            b,
            c,
            d
        );

// Issue #408
// Warnings that should be ignored sometimes suppress legitimate warnings.

        if (the_warning.directive_ignore_line) {
            return the_warning;
        }

// If there is already a warning on this token, suppress the new one. It is
// likely that the first warning will be the most meaningful.

        if (the_token.warning) {
            warning_list.pop();
            return the_warning;
        }
        the_token.warning = the_warning;
        return the_warning;
    }

    function warn_at(code, line, column, a, b, c, d) {

// Report an error at some line and column of the program. The warning object
// resembles an exception.

        const warning = {
            a, //jslint-ignore-line
            b, //jslint-ignore-line
            c, //jslint-ignore-line
            code,
            d, //jslint-ignore-line
            line,
            line_source: "",
            name: "JSLintError",
            ...line_list[Math.min(line, line_list.length - 1)]
        };
        let mm;
        jslint_assert(typeof column === "number", `column=${column}`);
        if (line >= line_list.length) {

// Handle premature EOF.

            warning.line = line_list.length - 1;
            column = warning.line_source.length - 1;
        }
        warning.column = (

// Fudge column numbers in warning message.

            jslint_fudge +
            Math.max(0, Math.min(column, warning.line_source.length - 1))
        );
        switch (code) {

// The bundle contains the raw text messages that are generated by jslint. It
// seems that they are all error messages and warnings. There are no "Atta
// boy!" or "You are so awesome!" messages. There is no positive reinforcement
// or encouragement. This relentless negativity can undermine self-esteem and
// wound the inner child. But if you accept it as sound advice rather than as
// personal criticism, it can make your programs better.

        case "bad_assignment_a":
            mm = `Bad assignment to '${a}'.`;
            break;
        case "bad_directive_a":
            mm = `Bad directive '${a}'.`;
            break;
        case "bad_get":
            mm = `A get function takes no parameters.`;
            break;
        case "bad_module_name_a":
            mm = `Bad module name '${a}'.`;
            break;
        case "bad_option_a":
            mm = `Bad option '${a}'.`;
            break;
        case "bad_set":
            mm = `A set function takes one parameter.`;
            break;
        case "duplicate_a":
            mm = `Duplicate '${a}'.`;
            break;
        case "empty_block":
            mm = `Empty block.`;
            break;
        case "expected_a":
            mm = `Expected '${a}'.`;
            break;
        case "expected_a_after_b":
            mm = `Expected '${a}' after '${b}'.`;
            break;
        case "expected_a_at_b_c":
            mm = (
                `Expected '${a}' at column ${b + jslint_fudge},` +
                ` not column ${c + jslint_fudge}.`
            );
            break;
        case "expected_a_at_end":
            mm = `Expected '${a}' at the end of its left operand's line.`;
            break;
        case "expected_a_b":
            mm = `Expected '${a}' and instead saw '${b}'.`;
            break;
        case "expected_a_b_before_c_d":
            mm = `Expected ${a} '${b}' to be ordered before ${c} '${d}'.`;
            break;
        case "expected_a_b_from_c_d":
            mm = (
                `Expected '${a}' to match '${b}' from line ${c}` +
                ` and instead saw '${d}'.`
            );
            break;
        case "expected_a_before_b":
            mm = `Expected '${a}' before '${b}'.`;
            break;
        case "expected_digits_after_a":
            mm = `Expected digits after '${a}'.`;
            break;
        case "expected_four_digits":
            mm = `Expected four digits after '\\u'.`;
            break;
        case "expected_identifier_a":
            mm = `Expected an identifier and instead saw '${a}'.`;
            break;
        case "expected_line_break_a_b":
            mm = `Expected a line break between '${a}' and '${b}'.`;
            break;
        case "expected_regexp_factor_a":
            mm = `Expected a regexp factor and instead saw '${a}'.`;
            break;
        case "expected_space_a_b":
            mm = `Expected one space between '${a}' and '${b}'.`;
            break;
        case "expected_statements_a":
            mm = `Expected statements before '${a}'.`;
            break;
        case "expected_string_a":
            mm = `Expected a string and instead saw '${a}'.`;
            break;
        case "expected_type_string_a":
            mm = `Expected a type string and instead saw '${a}'.`;
            break;
        case "freeze_exports":
            mm = (
                `Expected 'Object.freeze('. All export values should be frozen.`
            );
            break;

// PR-378 - Relax warning "function_in_loop".
//
//         case "function_in_loop":
//             mm = `Don't create functions within a loop.`;
//             break;

// PR-390 - Add numeric-separator check.

        case "illegal_num_separator":
            mm = `Illegal numeric separator '_' at column ${warning.column}.`;
            break;
        case "infix_in":
            mm = (
                `Unexpected 'in'. Compare with undefined,` +
                ` or use Object.hasOwn() instead.`
            );
            break;
        case "label_a":
            mm = `'${a}' is a statement label.`;
            break;
        case "misplaced_a":
            mm = `Place '${a}' at the outermost level.`;
            break;
        case "misplaced_directive_a":
            mm = `Place the '/*${a}*/' directive before the first statement.`;
            break;
        case "missing_await_statement":
            mm = `Expected await statement in async function.`;
            break;
        case "missing_m":
            mm = `Expected 'm' flag on a multiline regular expression.`;
            break;
        case "naked_block":
            mm = `Naked block.`;
            break;
        case "nested_comment":
            mm = `Nested comment.`;
            break;
        case "not_label_a":
            mm = `'${a}' is not a label.`;
            break;
        case "number_isNaN":
            mm = `Use Number.isNaN function to compare with NaN.`;
            break;
        case "redefinition_a_b":
            mm = `Redefinition of '${a}' from line ${b}.`;
            break;
        case "redefinition_global_a_b":
            mm = `Redefinition of global ${a} variable '${b}'.`;
            break;
        case "required_a_optional_b":
            mm = `Required parameter '${a}' after optional parameter '${b}'.`;
            break;
        case "reserved_a":
            mm = `Reserved name '${a}'.`;
            break;
        case "subscript_a":
            mm = `['${a}'] is better written in dot notation.`;
            break;
        case "temporal_dead_zone_a":
            mm = `'${a}' was used before it was defined.`;
            break;
        case "todo_comment":
            mm = `Unexpected TODO comment.`;
            break;
        case "too_long":
            mm = `Line is longer than 80 characters.`;
            break;
        case "too_many_digits":
            mm = `Too many digits.`;
            break;
        case "unassigned_var_a":
            mm = `Unassigned variable '${a}'.`;
            break;
        case "unclosed_comment":
            mm = `Unclosed comment.`;
            break;
        case "unclosed_disable":
            mm = (
                `Directive '/*jslint-disable*/' was not closed` +
                ` with '/*jslint-enable*/'.`
            );
            break;
        case "unclosed_mega":
            mm = `Unclosed mega literal.`;
            break;
        case "unclosed_string":
            mm = `Unclosed string.`;
            break;
        case "undeclared_a":
            mm = `Undeclared '${a}'.`;
            break;
        case "unexpected_a":
            mm = `Unexpected '${a}'.`;
            break;
        case "unexpected_a_after_b":
            mm = `Unexpected '${a}' after '${b}'.`;
            break;
        case "unexpected_a_before_b":
            mm = `Unexpected '${a}' before '${b}'.`;
            break;
        case "unexpected_at_top_level_a":
            mm = `Expected '${a}' to be in a function.`;
            break;
        case "unexpected_char_a":
            mm = `Unexpected character '${a}'.`;
            break;
        case "unexpected_comment":
            mm = `Unexpected comment.`;
            break;

// PR-347 - Disable warning "unexpected_directive_a".
//
//         case "unexpected_directive_a":
//             mm = `When using modules, don't use directive '/\u002a${a}'.`;
//             break;

        case "unexpected_expression_a":
            mm = `Unexpected expression '${a}' in statement position.`;
            break;
        case "unexpected_label_a":
            mm = `Unexpected label '${a}'.`;
            break;
        case "unexpected_parens":
            mm = `Don't wrap function literals in parens.`;
            break;
        case "unexpected_space_a_b":
            mm = `Unexpected space between '${a}' and '${b}'.`;
            break;
        case "unexpected_statement_a":
            mm = `Unexpected statement '${a}' in expression position.`;
            break;
        case "unexpected_trailing_space":
            mm = `Unexpected trailing space.`;
            break;
        case "unexpected_typeof_a":
            mm = (
                `Unexpected 'typeof'. Use '===' to compare directly with ${a}.`
            );
            break;
        case "unopened_enable":
            mm = (
                `Directive '/*jslint-enable*/' was not opened` +
                ` with '/*jslint-disable*/'.`
            );
            break;
        case "unreachable_a":
            mm = `Unreachable '${a}'.`;
            break;
        case "unregistered_property_a":
            mm = `Unregistered property name '${a}'.`;
            break;
        case "unused_a":
            mm = `Unused '${a}'.`;
            break;
        case "use_double":
            mm = `Use double quotes, not single quotes.`;
            break;

// PR-519 - Name the one way to invoke a function immediately.

        case "use_function_immediate":
            mm = (
                `Use '(function () {...}())', not an arrow function, for an` +
                ` immediate invocation.`
            );
            break;

// PR-386 - Fix issue #382 - Make fart-related warnings more readable.

        case "use_function_not_fart":
            mm = (
                `Use 'function (...)', not '(...) =>' when arrow functions` +
                ` become too complex.`
            );
            break;
        case "use_open":
            mm = (
                `Wrap a ternary expression in parens,` +
                ` with a line break after the left paren.`
            );
            break;
        case "use_spaces":
            mm = `Use spaces, not tabs.`;
            break;
        case "var_on_top_a_b":
            mm = `Move ${a} declaration to top of ${b} or script.`;
            break;
        case "var_switch":
            mm = `Don't declare variables in a switch.`;
            break;
        case "weird_condition_a":
            mm = `Weird condition '${a}'.`;
            break;
        case "weird_expression_a":
            mm = `Weird expression '${a}'.`;
            break;
        case "weird_loop":
            mm = `Weird loop.`;
            break;
        case "weird_property_a":
            mm = `Weird property name '${a}'.`;
            break;
        case "weird_relation_a":
            mm = `Weird relation '${a}'.`;
            break;

// PR-386 - Fix issue #382 - Make fart-related warnings more readable.

        case "wrap_fart_parameter":
            mm = `Wrap the parameter before '=>' in parens.`;
            break;
        case "wrap_immediate":
            mm = (
                `Wrap an immediate function invocation in parentheses to` +
                ` assist the reader in understanding that the expression is` +
                ` the result of a function, and not the function itself.`
            );
            break;
        case "wrap_regexp":
            mm = `Wrap this regexp in parens to avoid confusion.`;
            break;
        case "wrap_subexpression_a_b":
            mm = `Wrap the '${a}' subexpression beside '${b}' in parens.`;
            break;
        default:
            jslint_assert(undefined, `unknown_warning_code=${code}`);
        }

// Validate mm.

        jslint_assert(mm, code);
        warning.message = mm;

// PR-242 - Include stack_trace for jslint to debug itself for errors.

        if (option_dict.trace) {
            warning.stack_trace = new Error().stack;
        }
        if (warning.directive_ignore_line) {

// test_cause:
// ["0 //jslint-ignore-line", "warn_at", "(live)", "", 0]

            return warning;
        }
        warning_list.push(warning);
        return warning;
    }

    try {

// tokenize takes a source and produces from it an array of token objects.
// JavaScript is notoriously difficult to tokenize because of the horrible
// interactions between automatic semicolon insertion, regular expression
// literals, and now megastring literals. JSLint benefits from eliminating
// automatic semicolon insertion and nested megastring literals, which allows
// full tokenization to precede parsing.

        option_dict = {
            ...option_dict
        };
        Object.assign(
            state,
            {
                artifact,
                block_list,
                block_stack,
                directive_list,
                export_dict,
                function_list,
                function_stack,
                global_dict,
                global_list,
                import_list,
                is_equal,
                is_weird,
                line_list,
                mode_json: false,       // true if parsing JSON.
                mode_module: false,     // true if import or export was used.
                mode_property: false,   // true if directive /*property*/ is
                                        // ... used.
                mode_shebang: false,    // true if #! is seen on the first line.
                option_dict,
                property_dict,
                scope_block_pop,
                scope_block_push,
                scope_function_pop,
                scope_function_push,
                scope_report_push,
                source,
                stop,
                stop_at,
                syntax_dict,
                tenure,
                token_global,
                token_list,
                token_nxt: token_global,
                warn,
                warn_at,
                warning_list
            }
        );

// PHASE 1. Split <source> by newlines into <line_list>.

        jslint_phase1_split(state);

// PHASE 2. Lex <line_list> into <token_list>.

        jslint_phase2_lex(state);

// PHASE 3. Parse <token_list> into <token_tree> using the Pratt-parser.

        jslint_phase3_parse(state);

// PHASE 4. Walk <token_tree>, traversing all nodes of the tree. It is a
//          recursive traversal. Each node may be processed on the way down
//          (preaction) and on the way up (postaction).

        if (!state.mode_json) {
            jslint_phase4_walk(state);
        }

// PHASE 5. Check whitespace between tokens in <token_list>.

        if (
            !state.mode_json &&
            !warning_list.some(function ({
                code
            }) {
                if (mode_autofix) {

// PR-511 - jslint-autofix - Warning 'too_long' no longer blocks autofix.

                    return !jslint_autofix_warning_list.includes(code);
                }
                return true;
            })
        ) {
            jslint_phase5_whitage(state);
        }

// PHASE 6. Autofix whitespace-warnings in <source>, and re-lint the result.

        if (mode_autofix) {
            autofixed = jslint_phase6_autofix(state) || state.source;
            if (autofixed !== state.source) {

// Recurse jslint.

                result_autofix = jslint(
                    autofixed,
                    {
                        ...option_dict,
                        autofix: mode_autofix - 1
                    },
                    global_list
                );

// A stop in the re-lint can only be the fix's own doing - this pass parsed to
// the end, or phase 6 would have had a non-whitespace warning to block on - so
// discard the fix and report on <source> as-is, unfixed.

                if (!result_autofix.stop) {
                    return {
                        autofixed,
                        ...result_autofix
                    };
                }

// Name the discarded fix in this pass's own report, or a fixer defect would
// look exactly like an ordinary blocked file.

                result_autofix.warnings.forEach(function (warning) {
                    if (warning.mode_stop) {
                        warning_list.push({
                            ...warning,
                            message: (
                                "[autofix discarded - line and column refer" +
                                " to the autofixed text] " + warning.message
                            )
                        });
                    }
                });
            }
        }
        if (option_dict.test_internal_error) {
            jslint_assert(undefined, "test_internal_error");
        }
        if (option_dict.test_unknown_warning_code) {
            warn_at("test_unknown_warning_code", jslint_fudge, 0);
        }
    } catch (err) {
        mode_stop = true;
        err.message = "[JSLint was unable to finish] " + err.message;
        err.mode_stop = true;
        if (err.name !== "JSLintError") {
            err.column = jslint_fudge;
            err.line = jslint_fudge;
            err.line_source = "";
            err.stack_trace = err.stack;
        }
        if (warning_list.indexOf(err) === -1) {
            warning_list.push(err);
        }
    }

// Sort warning_list by mode_stop first, line, column respectively.

    warning_list.sort(function (aa, bb) {
        return (
            Boolean(bb.mode_stop) - Boolean(aa.mode_stop) ||
            aa.line - bb.line ||
            aa.column - bb.column
        );

// Update each warning with formatted_message ready-for-use by jslint_cli.

    }).map(function ({
        column,
        line,
        line_source,
        message,
        stack_trace = ""
    }, ii, list) {
        list[ii].formatted_message = String(
            String(ii + 1).padStart(2, " ") +
            ". \u001b[31m" + message + "\u001b[39m" +
            " \u001b[90m\/\/ line " + line + ", column " + column +
            "\u001b[39m\n" +
            ("    " + line_source.trim()).slice(0, 72) + "\n" +
            stack_trace
        ).trimEnd();
    });

    return {
        directives: directive_list,
        edition: jslint_edition,
        exports: export_dict,
        froms: import_list,
        functions: function_list,
        global: token_global,
        id: "(JSLint)",
        json: state.mode_json,
        lines: line_list,
        module: state.mode_module === true,
        ok: warning_list.length === 0 && !mode_stop,
        option: option_dict,
        property: property_dict,
        shebang: (
            state.mode_shebang
            ? line_list[jslint_fudge].line_source
            : undefined
        ),
        stop: mode_stop,
        tokens: token_list,
        tree: state.token_tree,
        warnings: warning_list
    };
}

// PR-362 - Add API Doc.

async function jslint_apidoc({
    example_list,
    github_repo,
    module_list,
    package_name,
    pathname,
    version
}) {

// This function will create API Doc from <module_list>.

    let elem_ii = 0;
    let html;

    function elem_create(moduleObj, key, moduleName) {

// This function will create a sub API Doc from elem <moduleObj>[<key>].

        let example = "N/A";
        let id = encodeURIComponent("apidoc.elem." + moduleName + "." + key);
        let name;
        let signature;
        let source;
        name = htmlEscape((typeof moduleObj[key]) + " " + key);
        if (typeof moduleObj[key] !== "function") {
            return {
                name,
                signature: (`
<a class="apidocElementLiA" href="#${id}">
${name}
</a>
                `),
                source: (`
<li>
    <h2>
    <a href="#${id}" id="${id}">
    ${name}
    </a>
    </h2>
</li>
                `)
            };
        }
        // init source
        source = htmlEscape(trim_start(moduleObj[key].toString()));
        // init signature
        source = source.replace((
            /(\([\S\s]*?\)) \{/
        ), function (match0, match1) {
            signature = htmlEscape(
                match1
                    .replace((/ *?\/\*[\S\s]*?\*\/ */g), "")
                    .replace((/ *?\/\/.*/g), "")
                    .replace((/\n{2,}/g), "\n")
            );
            return match0;
        });
        // init comment
        source = source.replace((
            /\n(?:\/\/.*?\n)+\n/
        ), "<span class=\"apidocCodeCommentSpan\">$&</span>");
        // init example
        example_list.some(function (example2) {
            example2.replace(
                new RegExp((
                    "((?:\\n.*?){8}(function )?)\\b" +
                    key +
                    "(\\((?:.*?\\n){8})"
                ), "g"),
                function (ignore, header, isDeclaration, footer) {
                    if (!isDeclaration) {
                        example = "..." + trim_start(
                            htmlEscape(header) +
                            "<span class=\"apidocCodeKeywordSpan\">" +
                            htmlEscape(key) +
                            "</span>" +
                            htmlEscape(footer)
                        ).trimEnd() + "\n...";
                    }
                    return "";
                }
            );
            return example !== "N/A";
        });
        if (source.length > 2048) {
            source = source.slice(0, 2048) + "...\n}\n";
        }
        return {
            name,
            signature: (`
<a class="apidocElementLiA" href="#${id}">
${name}<span class="apidocSignatureSpan">${signature}</span>
</a>
            `),
            source: (`
<li>
    <h2>
    <a href="#${id}" id="${id}">
    ${name}<span class="apidocSignatureSpan">${signature}</span>
    </a>
    </h2>
</li>
<li>Description and source-code:<pre class="apidocCodePre">${source}</pre></li>
<li>Example usage:<pre class="apidocCodePre">${example}</pre></li>
            `)
        };
    }

    function trim_start(str) {

// This function will normalize whitespace before <str>.

        let whitespace = "";
        str.trim().replace((
            /^ */gm
        ), function (match0) {
            if (whitespace === "" || match0.length < whitespace.length) {
                whitespace = match0;
            }
            return "";
        });
        str = str.replace(new RegExp("^" + whitespace, "gm"), "");
        return str;
    }
    await moduleFsInit();

// Html-escape params.

    github_repo = htmlEscape(github_repo);
    package_name = htmlEscape(package_name);
    version = htmlEscape(version);

// Init example_list.

    example_list = await Promise.all(example_list.map(async function (file) {

// This function will read example from given file.

        let result = await moduleFs.promises.readFile(file, "utf8");
        result = (
            "\n\n\n\n\n\n\n\n" +

// bug-workaround - Truncate example to manageable size.

            result.slice(0, 524288) +
            "\n\n\n\n\n\n\n\n"
        );
        result = result.replace((
            /\r\n?/g
        ), "\n");
        return result;
    }));

// Init module_list.

    module_list = await Promise.all(module_list.map(async function ({
        pathname
    }) {
        let moduleName = htmlEscape(JSON.stringify(pathname));
        let moduleObj = await import(pathname);
        if (moduleObj.default) {
            moduleObj = moduleObj.default;
        }
        return {
            elem_list: Object.keys(moduleObj).map(function (key) {
                return elem_create(moduleObj, key, moduleName);
            }).sort(function (aa, bb) {
                return (
                    aa.name < bb.name
                    ? -1
                    : 1
                );
            }).map(function (elem) {
                elem_ii += 1;

// PR-503 - Fix codeql-warning - Incomplete string escaping or encoding.

                elem.signature = elem.signature.replace(
                    (/<a[^>]*?>|">/),
                    `$&${elem_ii}. `
                );
                return elem;
            }),
            id: encodeURIComponent("apidoc.module." + moduleName),
            moduleName
        };
    }));
    html = (`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${package_name} API Doc">
<title>${package_name} apidoc</title>
<style>
/* jslint utility2:true */
/*csslint*/
body {
    margin: 0;
    padding: 20px;
}
.apidocCodeCommentSpan,
.apidocCodeKeywordSpan {
    background: royalblue;
    color: white;
}
.apidocCodeCommentSpan {
    display: block;
}
.apidocCodePre {
    background: #eef;
    border: 1px solid;
    font-size: 14px;
    overflow-wrap: break-word;
    padding: 5px;
    white-space: pre-wrap;
}
.apidocDiv {
    color: #555;
    font-family: sans-serif;
}
.apidocDiv a[href] {
    color: royalblue;
    text-decoration: none;
}
.apidocDiv a[href]:hover {
    text-decoration: underline;
}
.apidocDiv li a {
    display: inline-block;
    padding: 8px 0;
}
.apidocDiv ul {
    list-style: none;
    padding-left: 20px;
}
.apidocFooterDiv {
    margin-top: 20px;
    text-align: center;
}
.apidocModuleA {
    font-size: 24px;
    font-weight: bold;
}
.apidocSectionDiv {
    border-top: 1px solid;
    margin-top: 20px;
}
.apidocSignatureSpan {
    color: #666;
    white-space: pre-wrap;
}
</style>
</head>
<body>
<div class="apidocDiv">
<h1>API Doc for <a href="${github_repo}">${package_name} (${version})</a></h1>
<div class="apidocSectionDiv">
    <a href="#apidocTableOfContents1" id="apidocTableOfContents1">
        <h1>Table of Contents</h1>
    </a>
    <ul>
    `) + module_list.map(function ({
        elem_list,
        id,
        moduleName
    }) {
        return (
            (`
        <li>
            <a class="apidocModuleA" href="#${id}">Module ${moduleName}</a>
            <ul>
            `) +
            elem_list.map(function ({
                signature
            }) {
                return "<li>\n" + signature + "\n</li>\n";
            }).join("") +
            (`
            </ul>
        </li>
            `)
        );
    }).join("") + (`
    </ul>
</div>
    `) + module_list.map(function ({
        elem_list,
        id,
        moduleName
    }) {
        return (
            (`
<div class="apidocSectionDiv">
    <h1><a href="#${id}" id="${id}">Module ${moduleName}</a></h1>
    <ul>
            `) +
            elem_list.map(function ({
                source
            }) {
                return source;
            }).join("") +
            (`
    </ul>
</div>
            `)
        );
    }).join("") + (`
<div class="apidocFooterDiv">
    [
    This document was created with
    <a href="https://github.com/jslint-org/jslint">JSLint</a>
    ]
</div>
</div>
</body>
</html>
    `);

// PR-503 - Fix codeql-warning - Polynomial regular expression used on
// uncontrolled data.

    html = html.trim().replace((/(?<! ) +$/gm), "") + "\n";
    await fsWriteFileWithParents(pathname, html);
}

function jslint_assert(condition, message) {

// This function will throw <message> if <condition> is falsy.

    let error;
    if (condition) {
        return;
    }
    error = new Error(
        `This was caused by a bug in JSLint.
Please open an issue with this stack-trace (and possible example-code) at
https://github.com/jslint-org/jslint/issues.
edition = "${jslint_edition}";
${String(message).slice(0, 2000)}`
    );
    switch (message) {
    case "test_internal_error":
    case "unknown_warning_code=test_unknown_warning_code":
        error = {};
        break;
    }
    console.error(error);
    throw error;
}

async function jslint_cli({
    console_error,
    console_log,
    file,
    import_meta_url,
    mode_cli,
    mode_noop,
    option,
    process_argv,
    process_env,
    process_exit,
    source
}) {

// This function will run jslint from nodejs-cli.

    let command;
    let data;
    let exit_code = 0;
    let mode_autofix;
    let mode_report;
    let mode_wrapper_vim;
    let result;

// PR-509 - Add command jslint_autofix.

    function autofix_embedded({
        code,
        file,
        mode_conditional,
        option,
        rgx,
        suffix,
        suffix_file
    }) {

// This function will jslint each embedded block <rgx> matches, and return
// <code> with every autofixed block spliced back between the SAME delimiters
// - or undefined if no block was autofixed. <suffix> is the closing
// delimiter, which the capture deliberately excludes.
//
// A BLOCKED BLOCK IS LEFT AS IT WAS AND THE REST ARE STILL REPAIRED, unlike a
// blocked whole-file, which is not written at all.

        const code_fixed = code.replace(rgx, function (match0, match1, ii) {
            const result_embedded = jslint_from_file({
                code: match1,
                file: file + suffix_file,
                line_offset: (
                    jslint_fudge +

// Count line-terminators the way <jslint_rgx_crlf> splits them, without
// materialising every preceding line.

                    (
                        code
                            .slice(0, ii)
                            .match(new RegExp(jslint_rgx_crlf, "g"))
                            ?.length ||
                        0
                    )
                ),
                mode_conditional,
                option
            });
            if (
                result_embedded === undefined ||
                result_embedded.autofixed === undefined
            ) {
                return match0;
            }
            return (
                match0.slice(
                    0,
                    match0.length - match1.length - suffix.length
                ) +
                result_embedded.autofixed +
                suffix
            );
        });
        return (
            code_fixed === code
            ? undefined
            : code_fixed
        );
    }

    function jslint_from_file({
        code,
        file,
        line_offset = 0,
        mode_conditional,
        option = empty()
    }) {

// PR-513 - Pad with the block's OWN terminator. Phase 6 rejoins with the
// first one it sees, so a "\n" pad turned a CRLF block's fixed lines into LF.

        const line_pad = String(
            jslint_rgx_crlf.exec(code)?.[0] || "\n"
        ).repeat(line_offset);
        let result_from_file;
        if (
            mode_conditional &&
            !(
                /^\/\*jslint\b/m
            ).test(code.slice(0, 65536))
        ) {
            return;
        }
        option = {
            ...option,
            file
        };
        switch ((
            /\.\w+?$|$/m
        ).exec(file)[0]) {
        case ".html":

// Recursively jslint embedded "<script>\n...\n</script>".

            return {
                autofixed: autofix_embedded({
                    code,
                    file,
                    option: {
                        browser: true,
                        ...option
                    },
                    rgx: (
                        /^<script\b[^>]*?>(?:\n|\r\n?)([\S\s]*?(?:\n|\r\n?))<\/script>$/gm
                    ),
                    suffix: "</script>",
                    suffix_file: ".<script>.js"
                })
            };
        case ".md":

// Recursively jslint embedded "node --eval '\n...\n'".

            return jslint_node_eval({
                code,
                file,
                mode_conditional: true,
                option
            });
        case ".sh":

// Recursively jslint embedded "node --eval '\n...\n'".

            return jslint_node_eval({
                code,
                file,
                option
            });
        default:
            result_from_file = jslint(line_pad + code, option);

// The <line_pad> terminators prefixed above make the warnings absolute, and
// they ride along in <autofixed> too. Strip exactly them back off, so the
// caller splices the block back between its OWN delimiters.

            if (line_offset > 0 && result_from_file.autofixed !== undefined) {
                result_from_file.autofixed = (
                    result_from_file.autofixed.slice(line_pad.length)
                );
            }
        }

// Print only first 10 warnings to stderr.

        if (result_from_file.warnings.length > 0) {
            exit_code = 1;
            console_error(
                mode_wrapper_vim

// PR-349 - Print warnings in format readable by vim.

                ? result_from_file.warnings.slice(0, 10).map(function ({
                    column,
                    line,
                    message
                }, ii) {
                    return (
                        file +
                        ":" + ii +
                        ":" + line +
                        ":" + column +
                        ":" + message
                    );
                }).join("\n")

// Print warnings in format readable by human.

                : "\u001b[1mjslint " + file + "\u001b[22m\n" +
                result_from_file.warnings.slice(0, 10).map(function ({
                    formatted_message
                }) {
                    return formatted_message;
                }).join("\n")
            );
        }
        return result_from_file;
    }

    function jslint_node_eval({
        code,
        file,
        mode_conditional,
        option = empty()
    }) {
        return {
            autofixed: autofix_embedded({
                code,
                file,
                mode_conditional,
                option: {
                    beta: Boolean(
                        process_env.JSLINT_BETA &&
                        !(
                            /0|false|null|undefined/
                        ).test(process_env.JSLINT_BETA)
                    ),
                    node: true,
                    ...option
                },
                rgx: (
                    /\bnode\b.*? (?:--eval|-e) '(?:\n|\r\n?)([\S\s]*?(?:\n|\r\n?))'/gm
                ),
                suffix: "'",
                suffix_file: ".<node -e>.js"
            })
        };
    }

// PR-396 - window.jslint
// Check import.meta.url for directive to export jslint to window-object.
// Useful for ES5-era browser-scripts that rely on window.jslint,
// like CodeMirror.
//
// Example usage:
// <script type="module" src="./jslint.mjs?window_jslint=1"></script>

    import_meta_url = import_meta_url || jslint_import_meta_url;
    if (
        jslint_rgx_url_search_window_jslint.test(import_meta_url) &&
        (typeof globalThis === "object" && globalThis)
    ) {
        globalThis.jslint = jslint;
    }

// Feature-detect nodejs.

    if (!(
        (typeof process === "object" && process) &&
        process.versions &&
        typeof process.versions.node === "string" &&
        !mode_noop
    )) {
        return exit_code;
    }
    console_error = console_error || console.error;
    console_log = console_log || console.log;
    process_argv = process_argv || process.argv;
    process_env = process_env || process.env;
    process_exit = process_exit || process.exit;
    await moduleFsInit();
    if (
        !(

// Feature-detect nodejs-cli.

            process.execArgv.indexOf("--eval") === -1 &&
            process.execArgv.indexOf("-e") === -1 &&
            (
                (
                    /[\/|\\]jslint(?:\.[cm]?js)?$/m
                ).test(process_argv[1]) ||
                mode_cli
            ) &&
            (
                moduleUrl.fileURLToPath(import_meta_url) ===
                modulePath.resolve(process_argv[1])
            )
        ) &&
        !mode_cli
    ) {
        return exit_code;
    }

// init commmand

    command = String(process_argv[2]).split("=");
    command[1] = command.slice(1).join("=");

    switch (command[0]) {

// PR-362 - Add API Doc.

    case "jslint_apidoc":
        await jslint_apidoc({
            ...JSON.parse(process_argv[3]),
            pathname: command[1]
        });
        return;

// PR-509 - Add command jslint_autofix.

    case "jslint_autofix":
        file = command[1];
        mode_autofix = true;
        option = {
            ...option,
            autofix: true
        };
        break;

// PR-363 - Add command jslint_report.

    case "jslint_report":
        mode_report = command[1];
        process_argv = process_argv.slice(1);
        break;

// COMMIT-b26d6df2 - Add command jslint_wrapper_vim.

    case "jslint_wrapper_vim":
        mode_wrapper_vim = true;
        process_argv = process_argv.slice(1);
        break;

// PR-364 - Add command v8_coverage_report.

    case "v8_coverage_report":
        await v8CoverageReportCreate({
            consoleError: console_error,
            coverageDir: command[1],
            processArgv: process_argv.slice(3)
        });
        return;
    }

// Normalize file relative to process.cwd().

    process_argv.slice(2).some(function (arg) {
        if (!arg.startsWith("-")) {
            file = file || arg;
            return true;
        }
    });
    if (!file) {
        return;
    }
    file = modulePath.resolve(file) + "/";
    if (file.startsWith(process.cwd() + "/")) {
        file = file.replace(process.cwd() + "/", "").slice(0, -1) || ".";
    }
    file = file.replace((
        /\\/g
    ), "/").replace((
        /\/$/g
    ), "");
    if (source) {
        data = source;
    } else {

// jslint_cli - jslint directory.

        try {
            data = await moduleFs.promises.readdir(file, "utf8");
        } catch (ignore) {}
        if (data) {
            await Promise.all(data.map(async function (file2) {
                let code;
                let result_dir;
                let time_start = Date.now();

// PR-409 - Skip dotfile (e.g. .foo.js) when reading directory.

                if ((/^\./).test(file2)) {
                    return;
                }
                file2 = file + "/" + file2;
                switch ((/\.\w+?$|$/m).exec(file2)[0]) {
                case ".cjs":
                case ".html":
                case ".js":
                case ".json":
                case ".md":
                case ".mjs":
                case ".sh":
                    break;
                default:
                    return;
                }
                try {
                    code = await moduleFs.promises.readFile(file2, "utf8");
                } catch (ignore) {
                    return;
                }
                if (
                    (/(?:\b|_)(?:lock|min|raw|rollup)(?:\b|_)/).test(file2) ||
                    !(code && code.length < 1048576)
                ) {
                    return;
                }
                result_dir = jslint_from_file({
                    code,
                    file: file2,
                    option
                });
                if (mode_autofix && result_dir.autofixed !== undefined) {
                    await fsWriteFileWithParents(file2, result_dir.autofixed);
                }
                console_error(
                    "jslint - " + (Date.now() - time_start) + "ms - " + file2
                );
            }));
            process_exit(exit_code);
            return exit_code;
        }

// jslint_cli - jslint file.

        try {
            data = await moduleFs.promises.readFile(file, "utf8");
        } catch (err) {
            console_error(err);
            exit_code = 1;
            process_exit(exit_code);
            return exit_code;
        }
    }
    result = jslint_from_file({
        code: data,
        file,
        option
    });
    if (mode_autofix && result.autofixed !== undefined) {
        await fsWriteFileWithParents(file, result.autofixed);
    }
    if (mode_report) {

// A container-file - .html, .md, .sh - lints its embedded blocks one by one
// and returns no single lint-result, so there is nothing to report on.

        if (result.warnings === undefined) {
            console_error(`jslint_report - ${file} - not javascript file`);
            exit_code = 1;
            process_exit(exit_code);
            return exit_code;
        }
        result = jslint.jslint_report(result);
        result = `<body class="JSLINT_ JSLINT_REPORT_">\n${result}</body>\n`;
        await fsWriteFileWithParents(mode_report, result);
    }
    process_exit(exit_code);
    return exit_code;
}

function jslint_phase1_split() {

// PHASE 1. Split <source> by newlines into <line_list>.

    return;
}

function jslint_phase2_lex(state) {

// PHASE 2. Lex <line_list> into <token_list>.

    const {
        artifact,
        directive_list,
        global_dict,
        global_list,
        line_list,
        option_dict,
        stop,
        stop_at,
        tenure,
        token_global,
        token_list,
        warn,
        warn_at,
        warning_list
    } = state;
    const mode_digits_numeric_separator = 1;
    const mode_digits_regexp_quantifier = 2;
    const mode_digits_unicode_escape = 3;
    const opener_stack = [];    // Stack of opener tokens: (, [, {, ${.
    let char;                   // The current character being lexed.
    let column = 0;             // The column number of the next character.
    let from;                   // The starting column number of the token.
    let from_mega;              // The starting column of megastring.
    let line = 0;               // The line number of the next character.
    let line_disable;           // The starting line of "/*jslint-disable*/".
    let line_mega;              // The starting line of megastring.
    let line_source = "";       // The remaining line source string.
    let line_whole = "";        // The whole line source string.
    let mode_directive = true;  // true if directives are still allowed.
    let mode_mega = false;      // true if currently parsing a megastring
                                // ... literal.
    let mode_regexp;            // true if regular expression literal seen on
                                // ... this line.
    let opener_popped = empty();        // Last token popped from opener_stack.
    let snippet = "";           // A piece of string.
    let token_1;                // The first token.
    let token_prv = token_global;       // The previous token including
                                        // ... comments.
    let token_prv_expr = token_global;  // The previous token excluding
                                        // ... comments.

// Most tokens, including the identifiers, operators, and punctuators, can be
// found with a regular expression. Regular expressions cannot correctly match
// regular expression literals, so we will match those the hard way. String
// literals and number literals can be matched by regular expressions, but they
// don't provide good warnings. The functions char_after, char_before,
// read_digits, and char_after_escape help in the parsing of literals.

    function char_after(match) {

// Get the next character from the source line. Remove it from the line_source,
// and append it to the snippet. Optionally check that the previous character
// matched an expected value.

        if (match !== undefined && char !== match) {
            return (
                char === ""

// test_cause:
// ["aa=/", "char_after", "expected_a_after_b", "/", 4]
// ["aa=/(?-", "char_after", "expected_a_after_b", "-", 7]
// ["aa=/[", "char_after", "expected_a_after_b", "[", 5]

                ? stop_at(
                    "expected_a_after_b",
                    line,
                    column - 1,
                    match,

// At EOL, <snippet> may have been reset or trimmed, so use <line_list[line]>.

                    line_list[line].line_source.slice(-1)
                )

// test_cause:
// ["aa=/aa{/", "char_after", "expected_a_b", "/", 8]
// ["aa=/aa{/;", "char_after", "expected_a_b", "/", 8]

                : stop_at("expected_a_b", line, column - 1, match, char)
            );
        }
        char = line_source.slice(0, 1);
        snippet += char;
        column += char.length;
        line_source = line_source.slice(char.length);
        return char;
    }

    function char_after_escape(escape_char_list) {

// Validate char after escape "\\". <escape_char_list> lists the chars this
// caller may escape beyond the shared '/\`bfnrtu', such as a string's quote, a
// megastring's '${', or a regexp's metachars.

        char_after("\\");
        switch (char) {
        case "":
            if (escape_char_list === "${") {

// A megastring's '\' at end of line continues the line.

// test_cause:
// ["
// `\
// `
// ", "char_after_escape", "(live)", "", 0]

                return;
            }

// test_cause:
// ["\"\\", "char_after_escape", "unclosed_string", "", 2]

            return stop_at("unclosed_string", line, column - 0);
        case "/":
            return char_after();
        case "\\":
            return char_after();
        case "`":
            return char_after();
        case "b":
            return char_after();
        case "f":
            return char_after();
        case "n":
            return char_after();
        case "r":
            return char_after();
        case "t":

// test_cause:
// ["\"\\/\\\\\\`\\b\\f\\n\\r\\t\"", "char_after_escape", "(live)", "", 0]
// ["`\\/\\\\\\`\\b\\f\\n\\r\\t`", "char_after_escape", "(live)", "", 0]

            return char_after();
        case "u":
            if (char_after("u") === "{") {
                if (state.mode_json) {

// test_cause:
// ["[\"\\u{12345}\"]", "char_after_escape", "unexpected_a", "{", 5]

                    warn_at("unexpected_a", line, column - 1, char);
                }
                read_digits("x", mode_digits_unicode_escape);
                if (char !== "}") {

// test_cause:
// ["\"\\u{12345\"", "char_after_escape", "expected_a_before_b", "\"", 10]
// ["\"\\u{12345\";", "char_after_escape", "expected_a_before_b", "\"", 10]
// ["\"\\u{12\"", "char_after_escape", "expected_a_before_b", "\"", 7]
// ["`\\u{12345`", "char_after_escape", "expected_a_before_b", "`", 10]
// ["`\\u{12345`;", "char_after_escape", "expected_a_before_b", "`", 10]
// ["`\\u{12`", "char_after_escape", "expected_a_before_b", "`", 7]

                    warn_at(
                        "expected_a_before_b",
                        line,
                        column - 1,
                        "}",
                        char
                    );
                    return;
                }
                return char_after();
            }
            char_before();
            read_digits("x", mode_digits_unicode_escape);
            return;
        default:
            if (escape_char_list && escape_char_list.indexOf(char) >= 0) {
                return char_after();
            }

// test_cause:
// ["\"\\0\"", "char_after_escape", "unexpected_a_before_b", "0", 3]
// ["`\\0`", "char_after_escape", "unexpected_a_before_b", "0", 3]

            warn_at("unexpected_a_before_b", line, column - 1, "\\", char);
        }
    }

    function char_before() {

// Back up one character by moving a character from the end of the snippet to
// the front of the line_source.

        line_source = char + line_source;
        column -= char.length;

// Remove last character from snippet. At end of line <char> is "" and nothing
// was consumed, so nothing comes off column or snippet.

        snippet = snippet.slice(0, snippet.length - char.length);
        return char;
    }

    function check_numeric_separator(digits, column) {

// This function will check for illegal numeric-separator in <digits>.

        digits.replace((
            jslint_rgx_numeric_separator_illegal
        ), function (ignore, ii) {

// test_cause:
// ["0x0_0_", "check_numeric_separator", "illegal_num_separator", "", 6]
// ["0x0_0__0", "check_numeric_separator", "illegal_num_separator", "", 6]
// ["aa=1_2_", "check_numeric_separator", "illegal_num_separator", "", 7]
// ["aa=1_2__3", "check_numeric_separator", "illegal_num_separator", "", 7]
// ["aa=1_2_n", "check_numeric_separator", "illegal_num_separator", "", 7]

            warn_at("illegal_num_separator", line, column - 0 + ii);
            return "";
        });
    }

    function lex_comment() {
        let body;
        let ii = 0;
        let jj = 0;
        let the_comment;

// Create a comment object. Comments are not allowed in JSON text. Comments can
// include directives and notices of incompletion.

// Create token from comment //....

        if (snippet === "//") {
            snippet = line_source;
            line_source = "";
            the_comment = token_create("(comment)", snippet);
            if (mode_mega) {

// test_cause:
// ["`${//}`", "lex_comment", "unexpected_comment", "`", 4]

                warn("unexpected_comment", the_comment, "`");
            }

// Create token from comment /*...*/.

        } else {
            snippet = [];
            if (line_source[0] === "/") {

// test_cause:
// ["/*/", "lex_comment", "unexpected_a", "/", 3]
// ["/*/*", "lex_comment", "unexpected_a", "/", 3]

                warn_at("unexpected_a", line, column - 0, "/");
            }

// Lex/loop through each line until "*/".

            while (true) {
                // jslint_rgx_star_slash
                ii = line_source.indexOf("*/");
                if (ii >= 0) {
                    break;
                }
                // jslint_rgx_slash_star
                ii = line_source.indexOf("/*");
                if (ii >= 0) {

// test_cause:
// ["/*/*", "lex_comment", "nested_comment", "", 3]

                    warn_at("nested_comment", line, column - 0 + ii);
                }
                snippet.push(line_source);
                line_source = read_line();
                if (line_source === undefined) {

// test_cause:
// ["/*", "lex_comment", "unclosed_comment", "", 2]

                    return stop_at("unclosed_comment", line, column - 0);
                }
            }
            jj = line_source.slice(0, ii).search(
                jslint_rgx_slash_star_or_slash
            );
            if (jj >= 0) {

// test_cause:
// ["/*/**/", "lex_comment", "nested_comment", "", 3]

                warn_at("nested_comment", line, column - 0 + jj);
            }
            snippet.push(line_source.slice(0, ii));
            snippet = snippet.join(" ");
            column += ii + 2;
            line_source = line_source.slice(ii + 2);
            the_comment = token_create("(comment)", snippet);
        }

// Uncompleted work comment.

        if (!option_dict.devel && jslint_rgx_todo.test(snippet)) {

// test_cause:
// [" //todo", "lex_comment", "todo_comment", "(comment)", 2] //jslint-ignore-line
// ["//todo", "lex_comment", "todo_comment", "(comment)", 1] //jslint-ignore-line

            warn("todo_comment", the_comment);
        }

// Lex directives in comment.

        snippet.replace(jslint_rgx_directive, function (
            ignore,
            match1,
            match2
        ) {
            the_comment.directive = match1;
            body = match2;
        });
        if (the_comment.directive === undefined) {
            return the_comment;
        }
        directive_list.push(the_comment);
        if (!mode_directive) {

// test_cause:
// ["0; /*global aa*/", "lex_comment", "misplaced_directive_a", "global", 4]
// ["0\n/*global aa*/", "lex_comment", "misplaced_directive_a", "global", 1]

            warn_at("misplaced_directive_a", line, from, the_comment.directive);
            return the_comment;
        }

// lex_directive();
// JSLint recognizes three directives that can be encoded in comments. This
// function processes one item, and calls itself recursively to process the
// next one.

// Lex/loop through each directive in /*...*/

        ii = 0;
        body.replace(jslint_rgx_directive_part, function (
            match0,
            key,
            value,
            jj
        ) {
            if (ii !== jj) {

// test_cause:
// [" /*jslint !*/", "lex_comment", "bad_directive_a", "!", 2]
// ["/*jslint !*/", "lex_comment", "bad_directive_a", "!", 1]

                warn("bad_directive_a", the_comment, body.slice(ii));
            }
            if (match0 === "") {
                return "";
            }
            ii += match0.length;
            switch (the_comment.directive) {
            case "global":
                if (value) {

// test_cause:
// [" /*global aa:false*/", "lex_comment", "bad_option_a", "aa:false", 2]
// ["/*global aa:false*/", "lex_comment", "bad_option_a", "aa:false", 1]

                    warn("bad_option_a", the_comment, key + ":" + value);
                }
                global_dict[key] = "user-defined";

// PR-347 - Disable warning "unexpected_directive_a".
//
//                 state.mode_module = the_comment;

                break;
            case "jslint":
                if (!option_set_item(key, value !== "false")) {

// test_cause:
// ["/*jslint undefined*/", "lex_comment", "bad_option_a", "undefined", 1]

                    warn("bad_option_a", the_comment, key);
                }
                break;
            case "property":
                state.mode_property = true;
                tenure[key] = true;
                break;
            }
            return "";
        });
        return the_comment;
    }

    function lex_megastring() {
        const warning_list_untagged = [];
        let id;
        let ii;
        let match;

// The token is a megastring. We don't allow any kind of mega nesting.

        if (mode_mega) {

// test_cause:
// ["`${`", "lex_megastring", "expected_a_b", "`", 4]
// ["`${`;", "lex_megastring", "expected_a_b", "`", 4]

            return stop_at("expected_a_b", line, column - 1, "}", "`");
        }
        from_mega = from;
        line_mega = line;
        mode_mega = true;
        snippet = "";

// Parsing a mega literal is tricky. First create a ` token.

        token_create("`").warning_list_untagged = warning_list_untagged;
        from += 1;

// Then loop, building up a string, possibly from many lines, until seeing
// the end of file, a closing `, or a ${ indicting an expression within the
// string.

        while (true) {
            match = line_source.match(jslint_rgx_mega) || {
                "0": "",
                index: 0
            };
            snippet += line_source.slice(0, match.index);
            column += match.index;
            line_source = line_source.slice(match.index);
            match = match[0];
            switch (match) {
            case "${":

// if either ` or ${ was found, then the preceding joins the snippet to become
// a string token.

                token_create("(string)", snippet).quote = "`";
                snippet = "";

// If ${, then create tokens that will become part of an expression until
// a } token is made.

                column += 2;
                line_source = line_source.slice(2);
                token_create("${");

// Lex/loop through each token inside megastring-expression `${...}`.

                while (true) {
                    id = lex_token().id;
                    if (id === "{") {

// test_cause:
// ["`${{", "lex_megastring", "expected_a_b", "{", 4]

                        return stop_at(
                            "expected_a_b",
                            line,
                            column - 1,
                            "}",
                            "{"
                        );
                    }
                    if (id === "}") {
                        break;
                    }
                }
                break;
            case "\\":

// PR-513 - Check the escape with <char_after_escape>, as a string does, but
// move its warnings to <warning_list_untagged>, since a tagged-megastring may
// hold any escape. '$' and '{' escape '${'. Push back the char it leaves in
// <char>, which may be the closing '`'.

                ii = warning_list.length;
                char_after();
                char_after_escape("${");
                char_before();
                warning_list_untagged.push(...warning_list.splice(ii));
                break;
            case "`":

// if either ` or ${ was found, then the preceding joins the snippet to become
// a string token.

                token_create("(string)", snippet).quote = "`";
                snippet = "";

// Terminate megastring with `.

                column += 1;
                line_source = line_source.slice(1);
                mode_mega = false;
                return token_create("`");
            default:

// If neither ` nor ${ is seen, then the whole line joins the snippet.

                snippet += line_source + "\n";
                if (read_line() === undefined) {

// test_cause:
// [" `0", "lex_megastring", "unclosed_mega", "", 2]
// ["`", "lex_megastring", "unclosed_mega", "", 1]

                    return stop_at("unclosed_mega", line_mega, from_mega);
                }
            }
        }
    }

    function lex_number() {
        let prefix = snippet;

// PR-390 - Add numeric-separator check.

        check_numeric_separator(prefix, column - prefix.length);
        char_after();
        switch (prefix === "0" && char.toLowerCase()) {
        case "b":
        case "o":
        case "x":

// An uppercase radix prefix '0B', '0O' or '0X' is valid, so warn and read the
// digits as for its lowercase form.

            if (char !== char.toLowerCase()) {

// test_cause:
// ["aa=0B1", "lex_number", "expected_a_b", "B", 5]
// ["aa=0O7", "lex_number", "expected_a_b", "O", 5]
// ["aa=0X1", "lex_number", "expected_a_b", "X", 5]

                warn_at(
                    "expected_a_b",
                    line,
                    column - 1,
                    char.toLowerCase(),
                    char
                );
            }

// test_cause:
// ["aa=0b1", "lex_number", "(live)", "", 0]
// ["aa=0o7", "lex_number", "(live)", "", 0]
// ["aa=0x1", "lex_number", "(live)", "", 0]

            read_digits(char.toLowerCase(), mode_digits_numeric_separator);

// PR-351 - Ignore BigInt suffix 'n'.

            if (char === "n") {

// test_cause:
// ["aa=0x1fn", "lex_number", "(live)", "", 0]

                char_after("n");
            }
            break;
        default:
            if (char === ".") {
                read_digits("d", mode_digits_numeric_separator);
            }
            if (char === "E" || char === "e") {

// test_cause:
// ["aa=1e+5", "lex_number", "(live)", "", 0]
// ["aa=1e5", "lex_number", "(live)", "", 0]

                char_after(char);
                if (char !== "+" && char !== "-") {

// test_cause:
// ["aa=1e5", "lex_number", "(live)", "", 0]

                    char_before();
                }
                read_digits("d", mode_digits_numeric_separator);
            }
        }

// If the next character after a number is a digit or letter, then something
// unexpected is going on.

        if (
            (char >= "0" && char <= "9") ||
            (char >= "a" && char <= "z") ||
            (char >= "A" && char <= "Z")
        ) {

// test_cause:
// [" 0a", "lex_number", "unexpected_a_after_b", "0", 3]
// [" 0a;", "lex_number", "unexpected_a_after_b", "0", 3]

            return stop_at(
                "unexpected_a_after_b",
                line,
                column - 1,
                snippet.slice(-1),
                snippet.slice(0, -1)
            );
        }
        char_before();
        return token_create("(number)", snippet);
    }

    function lex_regexp() {

// Regexp
// Lex a regular expression literal.

        let flag;
        let mode_regexp_multiline;
        let result;
        let value;
        mode_regexp = true;

        function lex_regexp_bracketed() {
            let mode_regexp_range;

// RegExp
// Match a class.

            char_after("[");
            if (char === "^") {
                char_after("^");
            }
            while (true) {

// RegExp
// Match a character in a character class.

                switch (char) {
                case "":
                case "]":

// test_cause:
// ["aa=/[", "lex_regexp_bracketed", "(live)", "", 0]
// ["aa=/[]/", "lex_regexp_bracketed", "(live)", "", 0]

                    if (mode_regexp_range) {

// test_cause:
// ["aa=/[0-]/", "lex_regexp_bracketed", "unexpected_a", "-", 7]

                        warn_at("unexpected_a", line, column - 2, "-");
                    }
                    return char_after("]");

// PR-362 - Relax regexp-warning against using <space>.
//
//                 case " ":
//
// // test_cause:
// // ["aa=/[ ]/", "lex_regexp_bracketed", "expected_a_b", " ", 6]
//
//                     warn_at("expected_a_b", line, column, "\\u0020", " ");
//                     break;

                case "-":
                case "/":
                case "[":
                case "^":

// test_cause:
// ["aa=/[-]/", "lex_regexp_bracketed", "expected_a_before_b", "-", 6]
// ["aa=/[.^]/", "lex_regexp_bracketed", "expected_a_before_b", "^", 7]
// ["aa=/[/", "lex_regexp_bracketed", "expected_a_before_b", "/", 6]
// ["aa=/[\\\\/]/", "lex_regexp_bracketed", "expected_a_before_b", "/", 8]
// ["aa=/[\\\\[]/", "lex_regexp_bracketed", "expected_a_before_b", "[", 8]

                    warn_at(
                        "expected_a_before_b",
                        line,
                        column - 1,
                        "\\",
                        char
                    );
                    break;
                case "\\":
                    char_after_escape("BbDdSsWw-[]^");
                    char_before();
                    break;
                case "`":
                    if (mode_mega) {

// test_cause:
// ["`${/[`]/}`", "lex_regexp_bracketed", "unexpected_a", "`", 6]

                        warn_at("unexpected_a", line, column - 1, "`");
                    }
                    break;
                }
                char_after();
                mode_regexp_range = false;
                if (char === "-") {

// RegExp
// Match a range of subclasses.

                    mode_regexp_range = true;
                    char_after("-");
                }
            }
        }

        function lex_regexp_group() {

// RegExp
// Lex sequence of characters in regexp.

            let modifier_seen = "";
            switch (char) {
            case "":

// test_cause:
// ["/ /", "lex_regexp_group", "expected_regexp_factor_a", "", 3]

                warn_at("expected_regexp_factor_a", line, column - 0, char);
                break;
            case ")":

// test_cause:
// ["aa=/)", "lex_regexp_group", "expected_regexp_factor_a", ")", 5]
// ["aa=/);", "lex_regexp_group", "expected_regexp_factor_a", ")", 5]

                warn_at("expected_regexp_factor_a", line, column - 1, char);
                break;
            case "]":

// test_cause:
// ["aa=/]", "lex_regexp_group", "expected_regexp_factor_a", "]", 5]

                warn_at("expected_regexp_factor_a", line, column - 1, char);
                break;
            }
            while (true) {
                switch (char) {
                case "":
                case ")":
                case "/":
                case "]":
                    return;

// PR-362 - Relax regexp-warning against using <space>.
//
//                 case " ":
//
// // test_cause:
// // ["aa=/ /", "lex_regexp_group", "expected_a_b", " ", 5]
//
//                     warn_at("expected_a_b", line, column, "\\s", " ");
//                     char_after();
//                     break;

                case "$":
                    if (line_source[0] !== "/") {
                        mode_regexp_multiline = true;
                    }
                    char_after();
                    break;
                case "(":

// RegExp
// Match a group that starts with left paren.

                    char_after("(");
                    switch (char) {
                    case ":":

// test_cause:
// ["aa=/(:)/", "lex_regexp_group", "expected_a_before_b", ":", 6]

                        warn_at(
                            "expected_a_before_b",
                            line,
                            column - 1,
                            "?",
                            ":"
                        );
                        break;
                    case "?":
                        char_after("?");
                        switch (char) {

// ES1999-feature Negative lookahead assertion.

                        case "!":

// PR-437 - Add grammar for regexp-named-capture-group.

                        case "<":

// ES1999-feature Positive lookahead assertion.

                        case "=":
                            char_after();
                            break;

// PR-499 - Add ES2025-feature RegExp Modifiers.

                        case "-":
                        case "i":
                        case "m":
                        case "s":
                            modifier_seen = char;
                            char_after();
                            while (true) {

// A lone "-" adds and removes nothing, which v8 rejects - unlike "(?i-:".

                                if (char === ":" && modifier_seen !== "-") {
                                    char_after();
                                    break;
                                }
                                switch (char) {
                                case "-":
                                case "i":
                                case "m":
                                case "s":
                                    if (modifier_seen.includes(char)) {

// test_cause:
// ["aa=/(?--:x)/", "lex_regexp_group", "unexpected_a_after_b", "(?-", 8]
// ["aa=/(?ii:x)/", "lex_regexp_group", "unexpected_a_after_b", "(?i", 8]

                                        warn_at(
                                            "unexpected_a_after_b",
                                            line,
                                            column - 1,
                                            snippet.slice(-1),
                                            snippet.slice(0, -1)
                                        );
                                    }
                                    modifier_seen += char;
                                    char_after();
                                    break;
                                default:

// End of line inside (?flags - report the missing ":" the way char_after does.

                                    if (char === "") {
                                        return char_after(":");
                                    }

// test_cause:
// ["aa=/(?-.", "lex_regexp_group", "unexpected_a_after_b", "(?-", 8]
// ["aa=/(?-.)/", "lex_regexp_group", "unexpected_a_after_b", "(?-", 8]
// ["aa=/(?-:x)/", "lex_regexp_group", "unexpected_a_after_b", "(?-", 8]

                                    return stop_at(
                                        "unexpected_a_after_b",
                                        line,
                                        column - 1,
                                        snippet.slice(-1),
                                        snippet.slice(0, -1)
                                    );
                                }
                            }
                            break;
                        default:
                            char_after(":");
                        }
                        break;
                    }

// RegExp
// Recurse lex_regexp_group.

                    lex_regexp_group();
                    char_after(")");
                    break;
                case "*":
                case "+":
                case "?":
                case "{":
                case "}":

// test_cause:
// ["aa=/+/", "lex_regexp_group", "expected_a_before_b", "+", 5]
// ["aa=/.**/", "lex_regexp_group", "expected_a_before_b", "*", 7]
// ["aa=/?/", "lex_regexp_group", "expected_a_before_b", "?", 5]
// ["aa=/{/", "lex_regexp_group", "expected_a_before_b", "{", 5]
// ["aa=/}/", "lex_regexp_group", "expected_a_before_b", "}", 5]

                    warn_at(
                        "expected_a_before_b",
                        line, column - 1,
                        "\\",
                        char
                    );
                    char_after();
                    break;
                case "[":
                    lex_regexp_bracketed();
                    break;
                case "\\":

// test_cause:
// ["aa=/\\/", "lex_regexp_group", "(live)", "", 0]

// PR-437 - Add grammar for regexp-named-backreference.

                    char_after_escape("BbDdSsWw^${}[]():=!.|*+?k");
                    break;
                case "^":
                    if (snippet !== "^") {
                        mode_regexp_multiline = true;
                    }
                    char_after();
                    break;
                case "`":
                    if (mode_mega) {

// test_cause:
// ["`${/`/}`", "lex_regexp_group", "unexpected_a", "`", 5]

                        warn_at("unexpected_a", line, column - 1, "`");
                    }
                    char_after();
                    break;
                default:
                    char_after();
                }

// RegExp
// Match an optional quantifier.

                switch (char) {
                case "*":
                case "+":
                    if (char_after(char) === "?") {

// test_cause:
// ["aa=/.*?/", "lex_regexp_group", "(live)", "", 0]
// ["aa=/.+?/", "lex_regexp_group", "(live)", "", 0]

                        char_after("?");
                    }
                    break;
                case "?":
                    if (char_after("?") === "?") {

// test_cause:
// ["aa=/.??/", "lex_regexp_group", "unexpected_a", "?", 7]

                        warn_at("unexpected_a", line, column - 1, char);
                        char_after("?");
                    }
                    break;
                case "{":
                    read_digits("d", mode_digits_regexp_quantifier);
                    if (char_after("}") === "?") {

// test_cause:
// ["aa=/.{0}?/", "lex_regexp_group", "unexpected_a", "?", 9]

                        warn_at("unexpected_a", line, column - 1, char);
                        char_after("?");
                    }
                    break;
                }
            }
        }

// RegExp
// Scan the regexp literal. Give a warning if the first character is = because
// /= looks like a division assignment operator.

        snippet = "";
        char_after();
        if (char === "=") {

// test_cause:
// ["aa=/=/", "lex_regexp", "expected_a_before_b", "=", 5]

            warn_at("expected_a_before_b", line, column - 1, "\\", "=");
        }
        lex_regexp_group();

// RegExp
// Remove last character from snippet.

        snippet = snippet.slice(0, -1);

// RegExp
// Make sure there is a closing slash.

        value = snippet;
        char_after("/");

// RegExp
// Create flag.

        flag = empty();
        while (

// Regexp
// char is a letter.

            (char >= "a" && char <= "z\uffff") ||
            (char >= "A" && char <= "Z\uffff")
        ) {

// RegExp
// Process dangling flag letters.

            switch (!flag[char] && char) {

// PR-499 - Add ES2022-feature RegExp Match Indices.

            case "d":

// test_cause:
// ["aa=/./d", "lex_regexp", "(live)", "", 0]

                break;
            case "g":
                break;
            case "i":
                break;
            case "m":
                break;

// PR-499 - Add ES2018-feature s (dotall) flag for regular expressions.

            case "s":

// test_cause:
// ["aa=/./s", "lex_regexp", "(live)", "", 0]

                break;
            case "u":
                if (
                    flag.v //jslint-ignore-line
                ) {

// test_cause:
// ["aa=/./vu", "lex_regexp", "unexpected_a", "u", 8]
// ["aa=/./vu;", "lex_regexp", "unexpected_a", "u", 8]

                    warn_at("unexpected_a", line, column - 1, char);
                }
                break;

// PR-499 - Add ES2024-feature RegExp v flag with set-notation + str-properties.

            case "v":

// "u" and "v" select different grammars, so v8 rejects the pair.

                if (
                    flag.u //jslint-ignore-line
                ) {

// test_cause:
// ["aa=/./uv", "lex_regexp", "unexpected_a", "v", 8]

                    warn_at("unexpected_a", line, column - 1, char);
                }
                break;
            case "y":

// test_cause:
// ["aa=/./gimuy", "lex_regexp", "(live)", "", 0]

                break;
            default:

// test_cause:
// ["aa=/./gg", "lex_regexp", "unexpected_a", "g", 8]
// ["aa=/./z", "lex_regexp", "unexpected_a", "z", 7]

                warn_at("unexpected_a", line, column - 1, char);
            }
            flag[char] = true;
            char_after();
        }
        char_before();
        if (char === "/" || char === "*") {

// test_cause:
// ["aa=/.//", "lex_regexp", "unexpected_a", "/", 7]

            return stop_at("unexpected_a", line, column - 0, char);
        }
        result = token_create("(regexp)", char);
        result.flag = flag;
        result.value = value;
        if (
            mode_regexp_multiline &&
            !flag.m //jslint-ignore-line
        ) {

// test_cause:
// ["aa=/$^/", "lex_regexp", "missing_m", "", 7]
// ["aa=/$^/;", "lex_regexp", "missing_m", "", 7]

            warn_at("missing_m", line, column - 1);
        }
        return result;
    }

    function lex_slash_or_regexp() {

// The / can be a division operator or the beginning of a regular expression
// literal. It is not possible to know which without doing a complete parse.
// We want to complete the tokenization before we begin to parse, so we will
// estimate. This estimator can fail in some cases. For example, it cannot
// know if "}" is ending a block or ending an object literal, so it can
// behave incorrectly in that case; it is not meaningful to divide an
// object, so it is likely that we can get away with it. We avoided the worst
// cases by eliminating automatic semicolon insertion.

        let the_token;
        switch (
            token_prv_expr.identifier &&
            !token_prv_expr.dot &&
            token_prv_expr.id
        ) {
        case "case":
        case "delete":
        case "in":
        case "instanceof":
        case "new":
        case "typeof":
        case "void":
        case "yield":
            the_token = lex_regexp();

// test_cause:
// ["case /./", "lex_slash_or_regexp", "unexpected_a", "(regexp)", 6]
// ["delete /./", "lex_slash_or_regexp", "unexpected_a", "(regexp)", 8]
// ["in /./", "lex_slash_or_regexp", "unexpected_a", "(regexp)", 4]
// ["instanceof /./", "lex_slash_or_regexp", "unexpected_a", "(regexp)", 12]
// ["new /./", "lex_slash_or_regexp", "unexpected_a", "(regexp)", 5]
// ["typeof /./", "lex_slash_or_regexp", "unexpected_a", "(regexp)", 8]
// ["void /./", "lex_slash_or_regexp", "unexpected_a", "(regexp)", 6]
// ["yield /./", "lex_slash_or_regexp", "unexpected_a", "(regexp)", 7]

            return stop("unexpected_a", the_token);
        case "return":

// test_cause:
// ["function aa(){return /./;}", "lex_slash_or_regexp", "(live)", "", 0]

            return lex_regexp();
        }
        switch (!token_prv_expr.identifier && token_prv_expr.id.slice(-1)) {
        case "!":
        case "%":
        case "&":
        case "*":
        case "+":
        case "-":
        case "/":
        case ";":
        case "<":
        case ">":
        case "^":
        case "{":
        case "|":
        case "}":
        case "~":
            the_token = lex_regexp();

// test_cause:
// ["!/./", "lex_slash_or_regexp", "wrap_regexp", "(regexp)", 2]
// ["%/./", "lex_slash_or_regexp", "wrap_regexp", "(regexp)", 2]
// ["&/./", "lex_slash_or_regexp", "wrap_regexp", "(regexp)", 2]
// ["+/./", "lex_slash_or_regexp", "wrap_regexp", "(regexp)", 2]
// ["-/./", "lex_slash_or_regexp", "wrap_regexp", "(regexp)", 2]
// ["0 * /./", "lex_slash_or_regexp", "wrap_regexp", "(regexp)", 5]
// ["0 / /./", "lex_slash_or_regexp", "wrap_regexp", "(regexp)", 5]
// [";/./", "lex_slash_or_regexp", "wrap_regexp", "(regexp)", 2]
// ["</./", "lex_slash_or_regexp", "wrap_regexp", "(regexp)", 2]
// [">/./", "lex_slash_or_regexp", "wrap_regexp", "(regexp)", 2]
// ["^/./", "lex_slash_or_regexp", "wrap_regexp", "(regexp)", 2]
// ["{/./", "lex_slash_or_regexp", "wrap_regexp", "(regexp)", 2]
// ["|/./", "lex_slash_or_regexp", "wrap_regexp", "(regexp)", 2]
// ["}/./", "lex_slash_or_regexp", "wrap_regexp", "(regexp)", 2]
// ["~/./", "lex_slash_or_regexp", "wrap_regexp", "(regexp)", 2]

            warn("wrap_regexp", the_token);
            return the_token;
        case "(":
        case ",":
        case ":":
        case "=":
        case "?":
        case "[":

// test_cause:
// ["(/./", "lex_slash_or_regexp", "(live)", "", 0]
// [",/./", "lex_slash_or_regexp", "(live)", "", 0]
// [":/./", "lex_slash_or_regexp", "(live)", "", 0]
// ["=/./", "lex_slash_or_regexp", "(live)", "", 0]
// ["?/./", "lex_slash_or_regexp", "(live)", "", 0]
// ["aa[/./", "lex_slash_or_regexp", "(live)", "", 0]

            return lex_regexp();
        }
        if (line_source[0] === "=") {
            snippet = "/=";
            column += 1;
            line_source = line_source.slice(1);

// test_cause:
// ["0/=0", "lex_slash_or_regexp", "unexpected_a", "/=", 2]

            warn_at("unexpected_a", line, column - 2, "/=");
        }
        return token_create(snippet);
    }

    function lex_string(quote) {

// Create a string token.

        let the_token;
        if (!option_dict.single && quote === "'") {

// test_cause:
// [" ''", "lex_string", "use_double", "", 2]
// ["''", "lex_string", "use_double", "", 1]

            warn_at("use_double", line, column - 1);
        }
        snippet = "";
        char_after();

// Lex/loop through each character in "...".

        while (true) {
            switch (char) {
            case "":

// test_cause:
// ["\"", "lex_string", "unclosed_string", "", 1]

                return stop_at("unclosed_string", line, column - 0);
            case "\\":
                char_after_escape(quote);
                break;
            case "`":
                if (mode_mega) {

// test_cause:
// ["`${\"`\"}`", "lex_string", "unexpected_a", "`", 5]

                    warn_at("unexpected_a", line, column - 1, "`");
                }
                char_after("`");
                break;
            case quote:

// Remove last character from snippet.

                snippet = snippet.slice(0, -1);
                the_token = token_create("(string)", snippet);
                the_token.quote = quote;
                return the_token;
            default:
                char_after();
            }
        }
    }

    function lex_token() {
        let match;

// Lex/loop through each whitespace.

        while (true) {

// Lex/loop through each blank-line.

            while (!line_source) {
                line_source = read_line();
                from = 0;
                if (line_source === undefined) {
                    return (
                        mode_mega

// test_cause:
// [" `${//}`", "lex_token", "unclosed_mega", "", 2]
// ["`${//}`", "lex_token", "unclosed_mega", "", 1]

                        ? stop_at("unclosed_mega", line_mega, from_mega)
                        : line_disable !== undefined

// test_cause:
// ["/*jslint-disable*/", "lex_token", "unclosed_disable", "", 1]

                        ? stop_at("unclosed_disable", line_disable, column - 0)
                        : token_create("(end)")
                    );
                }
            }
            from = column;
            match = line_source.match(jslint_rgx_token);

// match[1] token
// match[2] whitespace
// match[3] identifier
// match[4] number
// match[5] rest

            if (!match) {

// test_cause:
// ["#", "lex_token", "unexpected_char_a", "#", 1]
// ["aa=#0", "lex_token", "unexpected_char_a", "#", 4]

                return stop_at(
                    "unexpected_char_a",
                    line,
                    column - 0,
                    line_source[0]
                );
            }
            snippet = match[1];
            column += snippet.length;
            line_source = line_source.slice(snippet.length);
            if (!match[2]) {
                break;
            }
        }

// The token is an identifier.

        if (match[3]) {
            return token_create(snippet, undefined, true);
        }

// Create token from number.

        if (match[4]) {
            return lex_number();
        }

// Create token from string "..." or '...'.

        if (snippet === "\"" || snippet === "'") {
            return lex_string(snippet);
        }

// Create token from megastring `...`.

        if (snippet === "`") {
            return lex_megastring();
        }

// Create token from comment /*...*/ or //....

        if (snippet === "/*" || snippet === "//") {
            return lex_comment();
        }

// Create token from slash /.

        if (snippet === "/") {
            return lex_slash_or_regexp();
        }
        return token_create(snippet);
    }

    function option_set_item(key, value) {

// These are the options that are recognized in the option object or that may
// appear in a /*jslint*/ directive. Most options will have a boolean value,
// usually true. Some options will also predefine some number of global
// variables.

        switch (key) {
        case "beta":            // Enable experimental warnings.
        case "bitwise":         // Allow bitwise operator.
        case "browser":         // Assume browser environment.
        case "convert":         // Allow conversion operator.
        case "couch":           // Assume CouchDb environment.
        case "devel":           // Allow console.log() and friends.
        case "ecma":            // Assume ECMAScript environment.
        case "eval":            // Allow eval().
        case "fart":            // Allow complex fat-arrow.
        case "for":             // Allow for-statement (deprecated).
        case "getset":          // Allow get() and set().
        case "indent2":         // Use 2-space indent.
        case "long":            // Allow long lines.
        case "node":            // Assume Node.js environment.
        case "nomen":           // Allow weird property name.
        case "single":          // Allow single-quote strings.
        case "subscript":       // Allow identifier in subscript-notation.
        case "test_internal_error":     // Test jslint's internal-error
                                        // ... handling-ability.
        case "test_unknown_warning_code": // Test jslint's unknown-warning-code
                                        // ... handling-ability.
        case "this":            // Allow 'this'.
        case "trace":           // Include jslint stack-trace in warnings.
        case "unordered":       // Allow unordered cases, params, properties,
                                // ... variables, and exports.
        case "variable":        // Allow unordered const and let declarations
                                // ... not at top of function-scope.
        case "white":           // Allow messy whitespace.
            option_dict[key] = value;
            break;

// PR-404 - Alias "evil" to sub-directive "eval" for backwards-compat.

        case "evil":

// test_cause:
// ["/*jslint evil*/", "option_set_item", "(live)", "", 0]

            return option_set_item("eval", value);

// PR-404 - Alias "nomen" to sub-directive "name" for backwards-compat.

        case "name":

// test_cause:
// ["/*jslint name*/", "option_set_item", "(live)", "", 0]

            return option_set_item("nomen", value);
        default:
            return false;
        }

// Initialize global-variables.

        switch (value && key) {
        case "browser":
        case "couch":
        case "devel":
        case "ecma":
        case "node":
            Object.entries(jslint_global_dict_all).forEach(function ([
                dict_name, dict
            ]) {
                if (
                    dict_name.startsWith(key) ||
                    (key === "browser" && dict_name === "node_auto")
                ) {
                    Object.entries(dict).forEach(function ([name, is_global]) {
                        if (dict_name === "node_auto") {
                            switch (dict_name === "node_auto" && key) {
                            case "browser":
                                if (is_global.includes("brow")) {
                                    global_dict[name] = "browser";
                                }
                                break;
                            case "node":
                                if (is_global.includes("node")) {
                                    global_dict[name] = "Node.js";
                                }
                                break;
                            }
                        } else {
                            if (is_global) {
                                global_dict[name] = (
                                    dict_name.startsWith("browser")
                                    ? "browser"
                                    : dict_name.startsWith("couch")

// test_cause:
// ["/*jslint couch*/", "option_set_item", "(live)", "", 0]

                                    ? "CouchDb"
                                    : dict_name.startsWith("devel")
                                    ? "development"
                                    : dict_name.startsWith("ecma")
                                    ? "ECMAScript"
                                    : "Node.js"
                                );
                            }
                        }
                    });
                }
            });
            break;
        }
        return true;
    }

    function read_digits(base, mode) {
        let digits = line_source.match(
            base === "b"

// test_cause:
// ["aa=0b1", "read_digits", "(live)", "", 0]

            ? jslint_rgx_digits_bits
            : base === "o"

// test_cause:
// ["aa=0o7", "read_digits", "(live)", "", 0]

            ? jslint_rgx_digits_octals
            : base === "x"
            ? jslint_rgx_digits_hexs
            : jslint_rgx_digits_decimals
        )[0];
        if (
            (
                digits.length === 0 &&
                (
                    mode === mode_digits_numeric_separator ||
                    (mode === mode_digits_unicode_escape && char === "{")
                )
            ) ||
            digits[0] === "_"
        ) {

// test_cause:
// ["0x", "read_digits", "expected_digits_after_a", "0x", 2]
// ["0x_", "read_digits", "expected_digits_after_a", "0x", 2]
// ["\"\\u{}\"", "read_digits", "expected_digits_after_a", "\\u{", 4]
// ["`\\u{}`", "read_digits", "expected_digits_after_a", "\\u{", 4]

            warn_at("expected_digits_after_a", line, column - 1, snippet);
        }

// PR-390 - Add numeric-separator check.

        if (mode === mode_digits_numeric_separator) {
            check_numeric_separator(digits, column);
        } else if (digits.indexOf("_") >= 0) {

// test_cause:
// ["\"\\u{1_2}\"", "read_digits", "illegal_num_separator", "", 6]
// ["`\\u{1_2}`", "read_digits", "illegal_num_separator", "", 6]

            warn_at(
                "illegal_num_separator",
                line,
                column + digits.indexOf("_")
            );
        }
        snippet += digits;
        column += digits.length;
        line_source = line_source.slice(digits.length);
        switch (mode) {
        case mode_digits_regexp_quantifier:
            if (digits.length === 0) {

// test_cause:
// ["aa=/aa{/", "read_digits", "expected_a_before_b", ",", 8]

                warn_at("expected_a_before_b", line, column - 0, "0", ",");
            }
            if (line_source[0] === ",") {

// test_cause:
// ["aa=/.{,/", "read_digits", "(live)", "", 0]

                char_after();

// Recurse read_digits.

                read_digits("d", undefined);
                return;
            }
            break;

        case mode_digits_unicode_escape:

// PR-513 - Check the code point's value, not its digit count. '\u{10FFFF}' and
// '\u{000041}' are legal. Above 10FFFF a string is a SyntaxError, and a regexp
// without flag 'u' reads '\u{110000}' as 'u' repeated. Both lint on, so warn.
// A megastring's '\u' gets here too. <char> is '{' only for '\u{...}'.

            if (char !== "{") {
                if (digits.length < 4) {

// test_cause:
// ["\"\\u0\"", "read_digits", "expected_four_digits", "", 5]
// ["\"\\u0\";", "read_digits", "expected_four_digits", "", 5]
// ["`\\u0`", "read_digits", "expected_four_digits", "", 5]

                    warn_at("expected_four_digits", line, column - 0);
                }
            } else if (Number.parseInt(digits, 16) > 0x10ffff) {

// test_cause:
// ["\"\\u{110000}\"", "read_digits", "too_many_digits", "", 11]
// ["`\\u{110000}`", "read_digits", "too_many_digits", "", 11]
// ["aa=/\\u{110000}/", "read_digits", "too_many_digits", "", 14]

                warn_at("too_many_digits", line, column - 0);
            }
            break;
        }
        char_after();
    }

    function read_line() {

// Put the next line of source in line_source. If the line contains tabs,
// replace them with spaces and give a warning. Also warn if the line contains
// unsafe characters or is too damn long.

        if (
            !option_dict.long &&
            line_whole.length > 80 &&
            line_disable === undefined &&
            !state.mode_json &&
            token_1 &&
            !mode_regexp
        ) {

// test_cause:
// ["/////////////////////////////////////////////////////////////////////////////////", "read_line", "too_long", "", 1] //jslint-ignore-line

            warn_at("too_long", line, 0);
        }
        column = 0;
        line += 1;
        mode_regexp = false;
        line_source = undefined;
        line_whole = "";
        if (line_list[line] === undefined) {
            return line_source;
        }
        line_source = line_list[line].line_source;
        line_whole = line_source;

// Scan each line for following ignore-directives:
// "/*jslint-disable*/"
// "/*jslint-enable*/"
// "//jslint-ignore-line"

        if (line_source === "/*jslint-disable*/") {

// test_cause:
// ["/*jslint-disable*/", "read_line", "(live)", "", 0]

            line_disable = line;
        } else if (line_source === "/*jslint-enable*/") {
            if (line_disable === undefined) {

// test_cause:
// ["/*jslint-enable*/", "read_line", "unopened_enable", "", 1]

                return stop_at("unopened_enable", line, column - 0);
            }
            line_disable = undefined;
        } else if (
            line_source.endsWith(" //jslint-ignore-line") ||
            line_source.endsWith(" //jslint-quiet")
        ) {

// test_cause:
// ["0 //jslint-ignore-line", "read_line", "(live)", "", 0]

            line_list[line].directive_ignore_line = true;
        }
        if (line_disable !== undefined) {

// test_cause:
// ["
// /*jslint-disable*/
// 0
// ", "read_line", "(live)", "", 0]

            line_source = "";
        }
        // jslint_rgx_tab
        if (line_source.indexOf("\t") >= 0) {
            if (!option_dict.white) {

// test_cause:
// [" \t0", "read_line", "use_spaces", "", 2]
// ["\t", "read_line", "use_spaces", "", 1]

                warn_at("use_spaces", line, line_source.indexOf("\t"));
            }
            line_source = line_source.replace(jslint_rgx_tab, " ");
        }
        if (!option_dict.white && line_source.endsWith(" ")) {

// test_cause:
// [" ", "read_line", "unexpected_trailing_space", "", 1]
// ["0 ", "read_line", "unexpected_trailing_space", "", 2]

            warn_at("unexpected_trailing_space", line, line_source.length - 1);
        }
        return line_source;
    }

    function token_create(id, value, identifier) {

// Create the token object and append it to token_list.

        const the_token = {
            from,
            id,
            identifier: Boolean(identifier),
            line,
            nr: token_list.length,
            thru: column,
            value
        };
        token_list.push(the_token);

// Directives must appear before the first statement.

        if (id !== "(comment)" && id !== ";") {
            mode_directive = false;
        }

// If this token is an identifier that touches a preceding number, or
// a "/", comment, or regular expression literal that touches a preceding
// comment or regular expression literal, then give a missing space warning.
// This warning is not suppressed by option_dict.white.

        if (
            token_prv.line === line &&
            token_prv.thru === from &&
            (id === "(comment)" || id === "(regexp)" || id === "/") &&
            (token_prv.id === "(comment)" || token_prv.id === "(regexp)")
        ) {

// test_cause:
// ["/**//**/", "token_create", "expected_space_a_b", "(comment)", 5]

            warn(
                "expected_space_a_b",
                the_token,
                artifact(token_prv),
                artifact(the_token)
            );
        }
        if (token_prv.id === "." && id === "(number)") {

// test_cause:
// [" .0", "token_create", "expected_a_before_b", ".", 2]
// [".0", "token_create", "expected_a_before_b", ".", 1]

            warn("expected_a_before_b", token_prv, "0", ".");
        }
        if (token_prv_expr.id === "." && the_token.identifier) {
            the_token.dot = true;
        }

// PR-385 - Bugfix - Fixes issue #382 - failure to detect destructured fart.
// Farts are now detected by keeping a list of most recent "(" tokens at any
// given depth. When a "=>" token is encountered, the most recent "(" token at
// current depth is marked as a fart.

        switch (id) {

// PR-514 - Bugfix - Push '{' and '${', so a ';' in a function-body inside
// a for-loop-head 'for (const aa of function () {...}())' is not mistaken for
// a for-loop-semicolon.

        case "${":
        case "(":
        case "[":
        case "{":
            opener_stack.unshift(the_token);
            break;
        case ")":
        case "]":

// PR-503 - Fix jslint crashing before warning about dangling ')' or ']'.

            opener_popped = opener_stack.shift() || empty();
            if (
                (id === ")" && opener_popped.id !== "(") ||
                (id === "]" && opener_popped.id !== "[")
            ) {

// test_cause:
// [" );", "token_create", "unexpected_a", ")", 2]
// [")", "token_create", "unexpected_a", ")", 1]
// [";(]", "token_create", "unexpected_a", "]", 3]
// [";[)", "token_create", "unexpected_a", ")", 3]
// ["]", "token_create", "unexpected_a", "]", 1]

                return stop("unexpected_a", the_token);
            }
            break;
        case ";":
            if (opener_stack[0]?.for_loop) {
                opener_stack[0].for_loop.for_semicolon = [
                    undefined,
                    undefined,
                    undefined
                ];
            }
            break;

// PR-503 - Fix jslint unable to continue parsing 'async aa => 0'.

        case "=>":

// PR-511 - Stop on line-break before '=>', which is a SyntaxError.

            if (token_prv_expr.line !== the_token.line) {

// test_cause:
// ["()//\n =>0", "token_create", "unexpected_a", "=>", 2]
// ["()\n =>0", "token_create", "unexpected_a", "=>", 2]
// ["aa\n =>0", "token_create", "unexpected_a", "=>", 2]

                return stop("unexpected_a", the_token);
            }
            if (token_prv_expr.identifier) {
                token_prv_expr.fart = the_token;
            }
            break;
        case "}":

// PR-xxx - A dangling '}' closes nothing, so forget the last opener. Else
// 'let bb} = aa' marked an earlier, closed '{' as a pattern.

            opener_popped = empty();
            if (opener_stack[0]?.id === "{" || opener_stack[0]?.id === "${") {
                opener_popped = opener_stack.shift();
            }
            break;
        }
        switch (token_prv_expr.id + " " + id) {
        case ") =>":
            opener_popped.fart = the_token;
            break;

// PR-xxx - Mark the '{' of '{aa}.bb', since it starts an expression, not a
// destructuring-pattern.

        case "] (":
        case "] .":
        case "] ?.":
        case "] [":
        case "] `":
        case "} (":
        case "} .":
        case "} ?.":
        case "} [":
        case "} `":
            opener_popped.is_operand = true;
            break;
        case "] =":
        case "} =":
            opener_popped.assignment = the_token;
            break;

// PR-508 - Add ES2018-feature Asynchronous Iteration - for await...of.

        case "await (":
            if (token_prv_expr.for_loop) {
                the_token.for_loop = token_prv_expr.for_loop;
                delete token_prv_expr.for_loop;
            }
            break;
        case "for (":

// PR-508 - Add ES2018-feature Asynchronous Iteration - for await...of.

        case "for await":
            the_token.for_loop = token_prv_expr;
            break;
        }

// The previous token is used to detect adjacency problems.

        token_prv = the_token;

// The token_prv_expr token is a previous token that was not a comment.
// The token_prv_expr token
// is used to disambiguate "/", which can mean division or regular expression
// literal.

        if (token_prv.id !== "(comment)") {
            token_prv_expr = token_prv;
        }
        return the_token;
    }

// Init global_dict and option_dict.

    option_set_item("ecma", true);
    Object.keys(option_dict).sort().forEach(function (key) {
        option_set_item(key, option_dict[key] === true);
    });
    object_assign_from_list(global_dict, global_list, "user-defined");

// Scan first line for "#!" and ignore it.

    if (line_list[jslint_fudge].line_source.startsWith("#!")) {

// test_cause:
// ["#!/usr/bin/env node", "jslint_phase2_lex", "(live)", "", 0]

        line += 1;
        state.mode_shebang = true;
    }
    token_1 = lex_token();
    state.mode_json = token_1.id === "{" || token_1.id === "[";

// Lex/loop through each token until (end).

    while (true) {
        if (lex_token().id === "(end)") {
            break;
        }
    }
}

function jslint_phase3_parse(state) {

// PHASE 3. Parse <token_list> into <token_tree> using the Pratt-parser.

// Parsing:

// Parsing weaves the tokens into an abstract syntax tree. During that process,
// a token may be given any of these properties:

//      arity       string
//      name        identifier
//      name_alias  identifier
//      expression  expressions
//      block       statements
//      else        statements (else, default, catch)

// Specialized tokens may have additional properties.

    const {
        artifact,
        block_stack,
        export_dict,
        function_list,
        function_stack,
        global_dict,
        import_list,
        is_equal,
        line_list,
        option_dict,
        property_dict,
        scope_block_pop,
        scope_block_push,
        scope_function_pop,
        scope_function_push,
        scope_report_push,
        stop,
        syntax_dict,
        tenure,
        token_global,
        token_list,
        warn,
        warn_at,
        warning_list
    } = state;
    let anon = "anonymous";     // The guessed name for anonymous functions.
    let mode_var;               // "var" if using var; "let" if using let.
    let scope_block;            // The current block-scope.
    let scope_function;         // The current function-scope.
    let token_ii = 0;           // The index of the next token in <token_list>.
    let token_now = token_global;       // The current token being examined in
                                        // ... the parse.
    let token_nxt = token_global;       // The next token to be examined in
                                        // ... <token_list>.
    let token_prv = token_global;       // The previous token examined.

    function advance(id, match) {

// Produce the next token.

// Attempt to give helpful names to anonymous functions.

        if (
            token_now.identifier &&
            token_now.id !== "function" &&
            token_now.id !== "async"
        ) {

// PR-516 - Bugfix - A keyword such as 'return' names no function, so reset
// <anon>, else it would keep an earlier identifier. Keep 'default', the name
// the spec gives 'export default function () {}', and a property name such as
// 'catch' in 'aa.catch' or '{catch: ...}', but not 'null' in 'aa ? null : ...'.

            anon = (
                (
                    syntax_dict[token_now.id] === undefined ||
                    token_now.id === "default" ||
                    token_prv.id === "." ||
                    token_prv.id === "?." ||
                    (
                        token_nxt.id === ":" &&
                        (token_prv.id === "{" || token_prv.id === ",")
                    )
                )
                ? token_now.id
                : "anonymous"
            );
        } else if (
            token_now.id === "(string)" &&
            jslint_rgx_identifier.test(token_now.value)
        ) {
            anon = token_now.value;
        }

// Attempt to match token_nxt with an expected id.

        if (id !== undefined && token_nxt.id !== id) {
            return (
                match === undefined

// test_cause:
// ["aa={};bb}=0", "advance", "expected_a_b", "}", 9]
// ["let{\"aa\"}=0", "advance", "expected_a_b", "}", 9]
// ["let{`aa`:aa}=0", "advance", "expected_a_b", "aa", 6]
// ["{0:0}", "advance", "expected_a_b", "0", 2]

                ? stop("expected_a_b", token_nxt, id, artifact())

// test_cause:
// ["{\"aa\":0", "advance", "expected_a_b_from_c_d", "{", 7]

                : stop(
                    "expected_a_b_from_c_d",
                    token_nxt,
                    id,
                    artifact(match),
                    match.line,
                    artifact()
                )
            );
        }

// Promote the tokens, skipping comments.

        token_prv = token_now;
        token_now = token_nxt;
        while (true) {
            token_nxt = token_list[token_ii];
            state.token_nxt = token_nxt;
            token_ii += 1;
            if (token_nxt.id !== "(comment)") {
                if (token_nxt.id === "(end)") {
                    token_ii -= 1;
                }
                break;
            }
            if (state.mode_json) {

// test_cause:
// ["[//]", "advance", "unexpected_a", "(comment)", 2]

                warn("unexpected_a");
            }
        }
    }

    function assignment(id) {

// Create an assignment operator. The one true assignment is different because
// its left side, when it is a variable, is not treated as an expression.
// That case is special because that is when a variable gets initialized. The
// other assignment operators can modify, but they cannot initialize.

        const the_symbol = symbol(id, 20);
        the_symbol.led_infix = function parse_assignment_led(left) {
            const the_token = token_now;
            let right;
            the_token.arity = "assignment";
            right = parse_expression(20 - 1);
            if (id === "=" && left.arity === "variable") {
                the_token.expression = right;
                the_token.name_list = [];       // 1. name_list for "aa = ..."
                name_declare(
                    undefined,          // scope_declared
                    "variable",         // role
                    false,              // readonly
                    the_token.name_list,        // name_list
                    left,               // name
                    false               // assigned
                );
            } else {
                the_token.expression = [left, right];
            }
            if (
                right.arity === "assignment" ||
                right.arity === "preassign" ||
                right.arity === "postassign"
            ) {

// test_cause:
// ["aa=aa++", "parse_assignment_led", "unexpected_a", "++", 6]

                warn("unexpected_a", right);
            }

// PR-xxx - Bugfix - Only '=' takes a pattern, whose targets <name_parse> has
// checked. '[aa] += bb' and '([aa]) = bb' are SyntaxErrors.

            if (the_token.name_list === undefined) {
                check_mutation(left);
            }
            return the_token;
        };
        return the_symbol;
    }

    function block(special) {

// Parse a block, a sequence of statements wrapped in braces.
//  special "body"      The block is a function body.
//          "ignore"    No warning on an empty block '{}'.
//          "naked"     No advance '{'.
//          undefined   An ordinary block.

        const implicit = (      // No advance '{'. No advance '}'.
            token_nxt.id !== "{" && special !== "body" && special !== "naked"
        );
        let parsed_block;
        let the_block;
        if (implicit) {

// PR-504 - Add implicit scope_block for:
// - if-else
// - for-loop
// - while-loop
// - do-while

// test_cause:
// ["do;while(0)", "block", "expected_a", "{", 3]
// ["for(;;);", "block", "expected_a", "{", 8]
// ["if(0);else if(0);else;", "block", "expected_a", "{", 17]
// ["if(0);else if(0);else;", "block", "expected_a", "{", 22]
// ["if(0);else if(0);else;", "block", "expected_a", "{", 6]
// ["while(0);", "block", "expected_a", "{", 9]

            warn("expected_a", token_nxt, "{");
        }
        if (!implicit && special !== "naked") {
            advance("{");
        }
        the_block = token_now;
        the_block.scope_block = true;
        scope_block = scope_block_push(the_block, true);
        if (special !== "body") {
            check_ordered_var(the_block);
        }
        the_block.arity = "statement";
        the_block.function_body = special === "body";

// Top level function bodies may include the "use strict" pragma.

        if (
            special === "body" &&
            function_stack.length === 2 &&
            token_nxt.value === "use strict"
        ) {
            token_nxt.statement = true;
            advance("(string)");
            semicolon();
        }
        parsed_block = parse_statement_block();
        the_block.block = parsed_block;
        if (parsed_block.length === 0) {
            if (!option_dict.devel && special !== "ignore") {

// test_cause:
// ["function aa(){}", "block", "empty_block", "{", 14]
// ["try{}catch({aa}){}", "block", "empty_block", "{", 17]

                warn("empty_block", the_block);
            }
            the_block.disrupt = false;
        } else {
            the_block.disrupt = parsed_block[parsed_block.length - 1].disrupt;
        }
        scope_block = scope_block_pop();
        if (!implicit) {
            advance("}");
        }
        return the_block;
    }

    function check_constant_key(name, value) {

// This function will warn if <value>, the computed property-name from '[' token
// <name>, is a constant.

        let key;
        if (
            value.id === "(number)" ||
            value.id === "(string)" ||
            value.id === "false" ||
            value.id === "null" ||
            value.id === "true"
        ) {

// PR-519 - Warn constant-key computed property-name. One way to write a
// constant key: '{"aa": bb}', not '{["aa"]: bb}'.

            key = (
                value.id === "(string)"
                ? `"${value.value}"`
                : artifact(value)
            );

// test_cause:
// ["aa={[0]:0}", "check_constant_key", "expected_a_b", "[0]", 5]
// ["aa={[0n]:0}", "check_constant_key", "expected_a_b", "[0n]", 5]
// ["aa={[0x1_0]:0}", "check_constant_key", "expected_a_b", "[0x1_0]", 5]
// ["aa={[\"aa\"\n]:0}", "check_constant_key", "expected_a_b", "[\"aa\"]", 5]
// ["aa={[false]:0}", "check_constant_key", "expected_a_b", "[false]", 5]
// ["aa={[null]:0}", "check_constant_key", "expected_a_b", "[null]", 5]
// ["aa={[true]:0}", "check_constant_key", "expected_a_b", "[true]", 5]
// ["let{[\"aa\"]:aa}=0", "check_constant_key", "expected_a_b", "[\"aa\"]", 5]

// PR-519 - A number key suggests its string, '{"16": bb}' for '{[0x1_0]: bb}',
// since '{16: bb}' warns too.

            warn("expected_a_b", name, (
                value.id === "(number)"
                ? JSON.stringify(String(
                    key.endsWith("n")
                    ? BigInt(key.slice(0, -1).replaceAll("_", ""))
                    : Number(key.replaceAll("_", ""))
                ))
                : key
            ), `[${key}]`);
        }
    }

    function check_left(left, right) {

// Warn if the left of <right> is not one of these:
//      (e ? f : g)
//      (e + f).b, (e + f)[b]
//      (e || f)(), (e || f)``
//      e?.b
//      e()
//      e.b
//      e[b]
//      identifier

// PR-519 - Allow member-access on a parenthesized binary-expression or ternary,
// explicit by its parens, as in '(aa + bb).padEnd(cc)', and a call or
// tagged-template only on '||', '&&' or '??', which can yield a function. A
// parenthesized literal warns, a second way to write '"aa".bb'.

// test_cause:
// ["(aa+aa).aa", "check_left", "(live)", "", 0]

        const id = left.id;
        if (!(
            left.identifier ||
            left.arity === "ternary" ||
            (
                left.arity === "binary" &&
                (
                    [".", "?.", "(", "["].includes(id) ||
                    (
                        left.wrapped &&
                        id !== "=>" &&
                        (
                            [".", "?.", "["].includes(right.id) ||
                            ["&&", "??", "||"].includes(id)
                        )
                    )
                )
            )
        )) {
            warn("unexpected_a", right);
        }
    }

    function check_mutation(the_thing) {

// The only expressions that may be assigned to are
//      e.b
//      e[b]
//      v

        const the_optional = optional_chain(the_thing);
        if (
            the_thing.arity !== "variable" &&
            the_thing.id !== "." &&
            (the_thing.id !== "[" || the_thing.arity !== "binary")
        ) {

// test_cause:
// [" 0=0", "check_mutation", "bad_assignment_a", "0", 2]
// ["({...{aa}}=0)", "check_mutation", "bad_assignment_a", "{", 6]
// ["0=0", "check_mutation", "bad_assignment_a", "0", 1]
// [";([aa])=0", "check_mutation", "bad_assignment_a", "[", 3]
// [";({aa})=0", "check_mutation", "bad_assignment_a", "{", 3]
// [";({aa}+=0)", "check_mutation", "bad_assignment_a", "{", 3]
// [";[aa()]=0", "check_mutation", "bad_assignment_a", "(", 5]
// [";[aa+aa]=0", "check_mutation", "bad_assignment_a", "+", 5]
// [";[aa]+=0", "check_mutation", "bad_assignment_a", "[", 2]
// [";[null]=0", "check_mutation", "bad_assignment_a", "null", 3]

            warn("bad_assignment_a", the_thing);
        } else if (the_optional) {

// PR-514 - Bugfix - An optional-chain is never an assignment target, so
// 'aa?.bb.cc = 0' and 'aa?.[bb] = 0' are SyntaxErrors too.

// test_cause:
// ["aa?.[aa]=0", "check_mutation", "bad_assignment_a", "?.", 5]
// ["aa?.aa.aa=0", "check_mutation", "bad_assignment_a", "?.", 3]

            warn("bad_assignment_a", the_optional, "?.");
        }
    }

    function check_not_top_level(thing) {

// Some features should not be at the outermost level.

        if (scope_function === token_global) {

// test_cause:
// [" for(;;){}", "check_not_top_level", "unexpected_at_top_level_a", "for", 2]
// ["
// while(0){}
// ", "check_not_top_level", "unexpected_at_top_level_a", "while", 1]

            warn("unexpected_at_top_level_a", thing);
        }
    }

    function check_ordered(type, token_list) {

// This function will warn if <token_list> is unordered.

        token_list
            .filter(function (token) {

// Issue #401 - Regression - Ignore tokens prefixed by ellipsis for sorting.

                return token && !token.ellipsis;
            })
            .reduce(function (aa, token) {
                const bb = artifact(token);
                if (!option_dict.unordered && aa > bb) {
                    warn("expected_a_b_before_c_d", token, type, bb, type, aa);
                }
                return bb;
            }, "");
    }

    function check_ordered_case(case_list) {

// This function will warn if <case_list> is unordered.

        case_list.filter(noop).map(function (token) {
            switch (token.identifier || token.id) {
            case "(number)":
                return {
                    order: 1,
                    token,
                    type: "number",
                    value: Number(artifact(token))
                };
            case "(string)":
                return {
                    order: 2,
                    token,
                    type: "string",
                    value: artifact(token)
                };
            case true:
                return {
                    order: 3,
                    token,
                    type: "identifier",
                    value: artifact(token)
                };
            }
        }).reduce(function (aa, bb) {
            if (

// PR-419 - Hide warning about unordered case-statements behind beta-flag.

                option_dict.beta &&
                !option_dict.unordered &&
                aa && bb &&
                (
                    aa.order > bb.order ||
                    (aa.order === bb.order && aa.value > bb.value)
                )
            ) {
                warn(
                    "expected_a_b_before_c_d",
                    bb.token,
                    `case-${bb.type}`,
                    bb.value,
                    `case-${aa.type}`,
                    aa.value
                );
            }
            return bb;
        }, undefined);
    }

    function check_ordered_var(the_variable) {

// This function will check:
// - const and let declarations are on top of scope_block.
// - const and let declarations are ordered within scope_block
// - var declarations are on top of scope_function.
// - var declarations are ordered within scope_function

        function check(variable_prv, bb) {
            switch (
                Boolean(variable_prv) &&
                !variable_prv.for_init &&
                variable_prv.id
            ) {
            case "const":
            case "let":
            case "var":
                if (
                    option_dict.beta &&
                    !option_dict.unordered &&
                    !option_dict.variable &&
                    name_first(variable_prv) &&
                    name_first(the_variable) &&
                    (
                        variable_prv.id + " " + name_first(variable_prv) >
                        the_variable.id + " " + name_first(the_variable)
                    )
                ) {

// test_cause:
// ["const bb=0;const aa=0", "check", "expected_a_b_before_c_d", "aa", 12]
// ["let bb;let aa", "check", "expected_a_b_before_c_d", "aa", 8]
// ["var bb;var aa", "check", "expected_a_b_before_c_d", "aa", 8]

                    warn(
                        "expected_a_b_before_c_d",
                        the_variable,
                        the_variable.id,
                        name_first(the_variable),
                        variable_prv.id,
                        name_first(variable_prv)
                    );
                }
                break;
            case "import":
            case false:

// test_cause:
// ["import \"aa\";let aa", "check", "(live)", "", 0]

                break;
            default:
                if (
                    (variable_prv.id !== "{" || the_variable.id === "var") &&
                    option_dict.beta &&
                    !option_dict.variable
                ) {

// test_cause:
// ["String();const aa=0", "check", "var_on_top_a_b", "block", 10]
// ["String();let aa", "check", "var_on_top_a_b", "block", 10]
// ["String();var aa", "check", "var_on_top_a_b", "function", 10]
// ["try{}catch{var aa}", "check", "var_on_top_a_b", "function", 12]
// ["while(0){var aa}", "check", "var_on_top_a_b", "function", 10]

                    warn("var_on_top_a_b", the_variable, the_variable.id, bb);
                }
            }
        }
        function name_first({name_list}) {

// PR-xxx - This function will return the id of the first name declared, past
// any default that comes before it in <name_list>, or undefined for '{} = aa'.

            return name_list.find(function ({id}) {
                return id !== "=";
            })?.id;
        }
        switch (the_variable.id) {
        case "const":
        case "let":
            check(scope_block.variable_prv, "block");
            scope_block.variable_prv = the_variable;
            break;
        case "var":
            check(scope_function.variable_prv, "function");
            scope_function.variable_prv = the_variable;
            break;
        default:
            scope_block.variable_prv = the_variable;
            scope_function.variable_prv = the_variable;
        }
    }

    function check_shorthand(name, value) {

// This function will warn '{aa: aa}', since '{aa}' is shorter.

// PR-xxx - Warn '{aa: aa}' in a destructuring-pattern, like in an
// object-literal.

        if (
            name.identifier &&
            name !== value &&
            name.id === value.id &&
            name.id !== "function"
        ) {

// test_cause:
// ["aa={aa:aa}", "check_shorthand", "unexpected_a", ": aa", 8]
// ["let{aa:aa}=0", "check_shorthand", "unexpected_a", ": aa", 8]

            warn("unexpected_a", value, ": " + name.id);
        }
    }

    function condition() {

// Parse the condition part of a do, if, while.

        const the_paren = token_nxt;
        let the_value;

// test_cause:
// ["do{}while()", "condition", "(live)", "", 0]
// ["if(){}", "condition", "(live)", "", 0]
// ["while(){}", "condition", "(live)", "", 0]

        advance("(");
        the_value = parse_expression(0);
        advance(")");
        if (the_value.wrapped === true) {

// test_cause:
// ["while((0)){}", "condition", "unexpected_a", "(", 6]

            warn("unexpected_a", the_paren);
        }

// Check for anticondition.

        switch (the_value.id) {
        case "%":

// test_cause:
// ["if(0%0){}", "condition", "unexpected_a", "%", 5]

            warn("unexpected_a", the_value);
            break;
        case "&":

// test_cause:
// ["if(0&0){}", "condition", "unexpected_a", "&", 5]

            warn("unexpected_a", the_value);
            break;
        case "(number)":

// test_cause:
// ["if(0){}", "condition", "unexpected_a", "0", 4]

            warn("unexpected_a", the_value);
            break;
        case "(string)":

// test_cause:
// ["if(\"aa\"){}", "condition", "unexpected_a", "aa", 4]

            warn("unexpected_a", the_value);
            break;
        case "*":

// test_cause:
// ["if(0*0){}", "condition", "unexpected_a", "*", 5]

            warn("unexpected_a", the_value);
            break;
        case "+":

// test_cause:
// ["if(0+0){}", "condition", "unexpected_a", "+", 5]

            warn("unexpected_a", the_value);
            break;
        case "-":

// test_cause:
// ["if(0-0){}", "condition", "unexpected_a", "-", 5]

            warn("unexpected_a", the_value);
            break;
        case "/":

// test_cause:
// ["if(0/0){}", "condition", "unexpected_a", "/", 5]

            warn("unexpected_a", the_value);
            break;
        case "<<":

// test_cause:
// ["if(0<<0){}", "condition", "unexpected_a", "<<", 5]

            warn("unexpected_a", the_value);
            break;
        case ">>":

// test_cause:
// ["if(0>>0){}", "condition", "unexpected_a", ">>", 5]

            warn("unexpected_a", the_value);
            break;
        case ">>>":

// test_cause:
// ["if(0>>>0){}", "condition", "unexpected_a", ">>>", 5]

            warn("unexpected_a", the_value);
            break;
        case "?":

// test_cause:
// ["if(0?0:0){}", "condition", "unexpected_a", "?", 5]

            warn("unexpected_a", the_value);
            break;
        case "^":

// test_cause:
// ["if(0^0){}", "condition", "unexpected_a", "^", 5]

            warn("unexpected_a", the_value);
            break;
        case "typeof":

// test_cause:
// ["if(typeof 0){}", "condition", "unexpected_a", "typeof", 4]

            warn("unexpected_a", the_value);
            break;
        case "|":

// test_cause:
// ["if(0|0){}", "condition", "unexpected_a", "|", 5]

            warn("unexpected_a", the_value);
            break;
        case "~":

// test_cause:
// ["if(~0){}", "condition", "unexpected_a", "~", 4]

            warn("unexpected_a", the_value);
            break;
        }
        return the_value;
    }

    function constant(id, type, value) {

// Create a constant symbol.

        const the_symbol = symbol(id);
        the_symbol.constant = true;
        the_symbol.nud_prefix = (
            typeof value === "function"
            ? value
            : function () {
                token_now.constant = true;
                if (value !== undefined) {
                    token_now.value = value;
                }
                return token_now;
            }
        );
        the_symbol.type = type;
        the_symbol.value = value;
        return the_symbol;
    }

    function constant_Function() {
        if (!option_dict.eval) {

// test_cause:
// [" Function", "constant_Function", "unexpected_a", "Function", 2]
// ["Function", "constant_Function", "unexpected_a", "Function", 1]

            warn("unexpected_a", token_now);
        } else if (token_nxt.id !== "(") {

// test_cause:
// ["
// /*jslint eval*/
// Function
// ", "constant_Function", "expected_a_before_b", "(end)", 8]

            warn("expected_a_before_b", token_nxt, "(", artifact());
        }
        return token_now;
    }

    function constant_arguments() {

// test_cause:
// [" arguments", "constant_arguments", "unexpected_a", "arguments", 2]
// ["arguments", "constant_arguments", "unexpected_a", "arguments", 1]

        warn("unexpected_a", token_now);
        return token_now;
    }

    function constant_eval() {
        if (!option_dict.eval) {

// test_cause:
// [" eval", "constant_eval", "unexpected_a", "eval", 2]
// ["eval", "constant_eval", "unexpected_a", "eval", 1]

            warn("unexpected_a", token_now);
        } else if (token_nxt.id !== "(") {

// test_cause:
// ["/*jslint eval*/\neval", "constant_eval", "expected_a_before_b", "(end)", 4]

            warn("expected_a_before_b", token_nxt, "(", artifact());
        }
        return token_now;
    }

    function constant_ignore() {

// test_cause:
// [" ignore", "constant_ignore", "unexpected_a", "ignore", 2]
// ["ignore", "constant_ignore", "unexpected_a", "ignore", 1]

        warn("unexpected_a", token_now);
        return token_now;
    }

    function constant_isInfinite() {

// test_cause:
// [" isFinite", "constant_isInfinite", "expected_a_b", "isFinite", 2]
// ["isFinite", "constant_isInfinite", "expected_a_b", "isFinite", 1]

        warn("expected_a_b", token_now, "Number.isFinite", "isFinite");
        return token_now;
    }

    function constant_isNaN() {

// test_cause:
// [" isNaN(0)", "constant_isNaN", "number_isNaN", "isNaN", 2]
// ["isNaN(0)", "constant_isNaN", "number_isNaN", "isNaN", 1]

        warn("number_isNaN", token_now);
        return token_now;
    }

    function constant_super() {

// PR-519 - Allow 'super.aa' and 'super[aa]' in an object-method or its
// arrow-function, under option 'this'.

        if (
            !option_dict.this ||
            !scope_function.method ||
            (token_nxt.id !== "." && token_nxt.id !== "[")
        ) {

// test_cause:
// ["
// /*jslint this*/
// aa={aa(){super()}}
// ", "constant_super", "unexpected_a", "super", 10]
// ["
// /*jslint this*/
// aa={aa:function(){super.aa}}
// ", "constant_super", "unexpected_a", "super", 19]
// ["
// /*jslint this*/
// super.aa
// ", "constant_super", "unexpected_a", "super", 1]
// ["aa={aa(){super.aa}}", "constant_super", "unexpected_a", "super", 10]

            warn("unexpected_a", token_now);
        }
        return token_now;
    }

    function constant_this() {
        if (!option_dict.this) {

// test_cause:
// [" this", "constant_this", "unexpected_a", "this", 2]
// ["this", "constant_this", "unexpected_a", "this", 1]

            warn("unexpected_a", token_now);
        }
        return token_now;
    }

    function infix(bp, id, f) {

// Create an infix operator.

        const the_symbol = symbol(id, bp);
        the_symbol.led_infix = function (left) {
            const the_token = token_now;
            the_token.arity = "binary";
            if (f) {
                return f(left);
            }
            the_token.expression = [left, parse_expression(bp)];
            return the_token;
        };
        return the_symbol;
    }

    function infix_dot(left) {
        const the_token = token_now;
        let name = token_nxt;
        if (
            (
                left.id !== "(string)" ||
                (
                    name.id !== "at" &&
                    name.id !== "charCodeAt" &&
                    name.id !== "includes" &&
                    name.id !== "indexOf" &&
                    name.id !== "isWellFormed" &&
                    name.id !== "match" &&
                    name.id !== "repeat" &&
                    name.id !== "replace" &&
                    name.id !== "toLowerCase" &&
                    name.id !== "toUpperCase" &&
                    name.id !== "toWellFormed"
                )
            ) &&
            (
                left.id !== "[" ||
                (
                    name.id !== "at" &&
                    name.id !== "concat" &&
                    name.id !== "every" &&
                    name.id !== "filter" &&
                    name.id !== "find" &&
                    name.id !== "findIndex" &&
                    name.id !== "flat" &&
                    name.id !== "flatMap" &&
                    name.id !== "forEach" &&
                    name.id !== "includes" &&
                    name.id !== "join" &&
                    name.id !== "map" &&
                    name.id !== "reduce" &&
                    name.id !== "some" &&
                    name.id !== "toReversed" &&
                    name.id !== "toSorted"
                )
            ) &&
            (
                left.id !== "(regexp)" ||
                (name.id !== "exec" && name.id !== "test")
            )
        ) {

// test_cause:
// ["((aa)=>0).aa", "check_left", "unexpected_a", ".", 10]
// ["(/./)?.0", "check_left", "unexpected_a", "?.", 6]
// ["(\"\").aa", "check_left", "unexpected_a", ".", 5]
// ["({aa:{bb}.cc}=0)", "check_left", "unexpected_a", ".", 10]
// ["\"\".aa", "check_left", "unexpected_a", ".", 3]
// ["\"aa\"?.0", "check_left", "unexpected_a", "?.", 5]
// ["aa=[]?.aa", "check_left", "unexpected_a", "?.", 6]
// ["new aa``.aa()", "check_left", "unexpected_a", ".", 9]
// ["new aa``?.aa()", "check_left", "unexpected_a", "?.", 9]

            check_left(left, the_token);
        }

// Issue #468 - Fix optional dynamic-property/function-call not recognized.

        if (
            the_token.id === "?." &&
            (name.id === "[" || name.id === "(")
        ) {

// test_cause:
// ["aa?.(bb)", "infix_dot", "(live)", "", 0]
// ["aa?.[bb]", "infix_dot", "(live)", "", 0]

// PR-514 - Bugfix - The '?.' token leaves the tree here, so mark the '[' or '('
// that follows it, for <optional_chain>.

            name.optional = true;
            return left;
        }
        if (!name.identifier) {

// test_cause:
// ["(0+0)?.0", "infix_dot", "expected_identifier_a", "0", 8]
// ["(0+0)?.0;", "infix_dot", "expected_identifier_a", "0", 8]
// ["aa.0", "infix_dot", "expected_identifier_a", "0", 4]
// ["aa?.0", "infix_dot", "expected_identifier_a", "0", 5]

            return stop("expected_identifier_a", name);
        }

// PR-xxx - Warn 'aa.hasOwnProperty(bb)', which fails on an object without a
// prototype, or with its own property of that name.

        if (name.id === "hasOwnProperty") {

// test_cause:
// ["aa.hasOwnProperty", "infix_dot", "expected_a_b", "hasOwnProperty", 4]

            warn("expected_a_b", name, "Object.hasOwn", "hasOwnProperty");
        }
        advance();
        survey(name);

// The property name is not an expression.

        the_token.name = name;
        the_token.expression = left;
        return the_token;
    }

    function infix_fart_unwrapped() {
        if (!token_prv.identifier) {

// test_cause:
// [" 0=>0", "infix_fart_unwrapped", "expected_identifier_a", "0", 2]
// ["0=>0", "infix_fart_unwrapped", "expected_identifier_a", "0", 1]

            return stop("expected_identifier_a", token_prv);
        }

// PR-499 - Update ES2015-feature arrow, to continue parsing unwrapped-form
// with warning, instead of stopping.

        return prefix_function(token_now, true, true);
    }

    function infix_grave(left) {
        const the_optional = optional_chain(left);
        const the_tick = prefix_tick(true);
        if (the_optional) {

// test_cause:
// ["aa?.aa``", "infix_grave", "unexpected_a", "?.", 3]

            warn("unexpected_a", the_optional, "?.");
        }

// test_cause:
// ["0``", "check_left", "unexpected_a", "`", 2]

        check_left(left, the_tick);
        the_tick.expression = [left].concat(the_tick.expression);
        return the_tick;
    }

    function infix_lbracket(left) {
        const the_token = token_now;
        let name;
        let the_subscript = parse_expression(0);
        if (the_subscript.id === "(string)" || the_subscript.id === "`") {
            name = survey(the_subscript);

// PR-404 - Add new sub-directive "subscript" to play nice with Google Closure.

            if (!option_dict.subscript && jslint_rgx_identifier.test(name)) {

// test_cause:
// ["aa[`aa`]", "infix_lbracket", "subscript_a", "aa", 4]

                warn("subscript_a", the_subscript, name);
            }
        }

// PR-519 - Allow subscript of an array- or object-literal, '[aa, bb][cc]' and
// '{aa: bb}[cc]'. Inline is the one way for a single-use lookup [owner]. A
// constant key '[aa]["aa"]' still warns, as its dot notation would.

// test_cause:
// ["aa=[aa][0]", "infix_lbracket", "(live)", "", 0]
// ["aa={aa:0}[aa]", "infix_lbracket", "(live)", "", 0]

        if (name !== undefined || (left.id !== "{" && left.id !== "[")) {

// test_cause:
// ["0[0]", "check_left", "unexpected_a", "[", 2]
// ["aa=[aa][\"aa\"]", "check_left", "unexpected_a", "[", 8]

            check_left(left, the_token);
        }
        the_token.expression = [left, the_subscript];
        advance("]");
        return the_token;
    }

    function infix_lparen(left) {
        const the_paren = token_now;
        let the_argument;
        if (left.id === "=>") {

// PR-519 - An arrow-function invoked immediately needs its parens, so warning
// unexpected_parens on them cannot be obeyed. Name the one way instead.

// test_cause:
// ["((aa)=>0)()", "infix_lparen", "use_function_immediate", "=>", 6]
// ["aa=((aa)=>0)?.()", "infix_lparen", "use_function_immediate", "=>", 9]

            warn("use_function_immediate", left);
        } else if (left.id !== "function") {

// test_cause:
// ["(aa+aa)()", "check_left", "unexpected_a", "(", 8]
// ["0()", "check_left", "unexpected_a", "(", 2]

            check_left(left, the_paren);
        }
        the_paren.expression = [left];
        if (token_nxt.id !== ")") {

// Parse/loop through each token in expression (...).

            while (true) {
                if (token_nxt.id === "...") {

// test_cause:
// ["aa(...aa)", "infix_lparen", "(live)", "", 0]

                    the_argument = prefix_ellipsis();
                } else {
                    the_argument = parse_expression(10);
                }
                the_paren.expression.push(the_argument);
                if (token_nxt.id !== ",") {
                    break;
                }
                advance(",");
            }
        }
        advance(")", the_paren);
        if (the_paren.expression.length === 2) {
            if (
                the_argument.wrapped === true &&

// PR-483 - Allow parenthesis after ellipsis inside a function call.

                the_argument.ellipsis !== true
            ) {

// test_cause:
// ["aa((0))", "infix_lparen", "unexpected_a", "(", 3]

                warn("unexpected_a", the_paren);
            }
            if (the_argument.id === "(") {
                the_argument.wrapped = true;
            }
        }
        return the_paren;
    }

    function infixr(bp, id) {

// Create a right associative infix operator.

        const the_symbol = symbol(id, bp);
        the_symbol.led_infix = function parse_infixr_led(left) {
            const the_token = token_now;

// test_cause:
// ["0**0", "parse_infixr_led", "(live)", "", 0]

            the_token.arity = "binary";
            the_token.expression = [left, parse_expression(bp - 1)];
            return the_token;
        };
        return the_symbol;
    }

// PR-502 - Unify name_list.push() logic with helper-function name_declare().

    function name_declare(
        scope_declared,
        role,
        readonly,
        name_list,
        name,
        assigned
    ) {

// This function will:
// 1. Push <name> to <name_list>.
// 2. Set <name>.assigned, <name>.readonly and <name>.role from the arguments.
//    An existing variable given a new value is marked by <post_a_assignment>.
// 3. Declare <name> in <scope_declared>.context, unless <scope_declared> is
//    undefined, as for the plain assignment 'aa = 0'.
//
// Most calls to name_declare() are commented regarding thing being declared,
// and its lifecycle. Below is a copy of all such comments.
//
// 1.imp.1 - Mark 'declared', the import-name, during import-statement.
// 1.imp.2 - Mark 'alive', the import-name, after import-statement.
// 1.imp.3 - Mark 'assigned', the import-name, during import-statement.
// 1.imp.4 - Mark 'readonly', the import-name, during import-statement.
//
// 2.fun.1 - Mark 'declared', the function-name, during function-declaration.
// 2.fun.2 - Mark 'alive', the function-name, during function-declaration.
// 2.fun.3 - Mark 'assigned', the function-name, during function-declaration.
// 2.fun.4 - Mark 'readonly', the function-name, during function-declaration.
//
// 3.cat.1 - Mark 'declared', the catch-variable, before catch-block.
// 3.cat.2 - Mark 'alive', the catch-variable, before catch-block.
// 3.cat.3 - Mark 'assigned', the catch-variable, before catch-block.
// 3.cat.4 - Mark 'readonly', the catch-variable, before catch-block.
//
// 3.glo.1 - Mark 'declared', the global-variable, immediately.
// 3.glo.2 - Mark 'alive', the global-variable, immediately.
// 3.glo.3 - Mark 'assigned', the global-variable, immediately.
// 3.glo.4 - Mark 'readonly', the global-variable, immediately.
//
// 3.var.1 - Mark 'declared', the variable, during variable-declaration.
// 3.var.2 - Mark 'alive', the variable, after variable-declaration.
// 3.var.3 - Mark 'assigned', the variable, after assignment.
// 3.var.3 - Mark 'assigned', the variable, during destructuring.
// 3.var.3 - Mark 'assigned', the variable, during variable-declaration.
// 3.var.4 - Mark 'readonly', the variable, if const.
//
// 4.par.1 - Mark 'declared', the function-parameter, during destructuring.
// 4.par.1 - Mark 'declared', the function-parameter, if unwrapped.
// 4.par.2 - Mark 'alive', the function-parameter, after destructuring.
// 4.par.3 - Mark 'assigned', the function-parameter, during destructuring.
// 4.par.3 - Mark 'assigned', the function-parameter, if unwrapped.
//
// 5.lab.1 - Mark 'declared', the label-name, before control-flow-block.
// 5.lab.2 - Mark 'alive', the label-name, before control-flow-block.
// 5.lab.3 - Mark 'assigned', the label-name, before control-flow-block.
// 5.lab.4 - Mark 'readonly', the label-name, before control-flow-block.
//
// The 2.fun tags also cover a named function-expression, whose name is
// declared in <scope_name>, a scope outside its function.
//
// PR-514 - Deviations from the spec, reviewed 2026-09-29, each kept. A fixed
// one is commented at its site, and a Todo is in CHANGELOG.md.
//
// - 1.imp.2 - Kept. An import used above its import-statement warns
//   temporal_dead_zone_a, though imports are hoisted.
// - 2.fun.1 - Kept. 'let aa;(function aa(){})' warns redefinition_a_b, but
//   the reverse order does not. ESLint no-shadow is off by default.
// - 2.fun.4 - Kept. Reassigning a function warns, as ESLint no-func-assign.
// - 3.cat.4 - Kept. Reassigning a catch-variable warns, as ESLint no-ex-assign.
// - 3.glo.4 - Kept. Reassigning a global warns, as ESLint no-global-assign.
// - 3.var.1 - Kept. Unlike the spec, jslint gives a switch no block scope, so a
//   'let' in a case is seen after the switch. It is moot, since var_switch
//   warns that 'let'.
// - 3.var.2 - Kept. A 'var' read above its declaration warns
//   temporal_dead_zone_a, though its hoisted value 'undefined' is valid.
// - 3.var.2 - Kept. A function reading a 'let' declared below it warns. See
//   the note in <name_lookup>.
// - 3.var.3 - Kept. '&&=' and '+=' do not assign an unassigned variable, which
//   stays undefined or becomes NaN, so it warns unassigned_var_a. ESLint
//   no-unassigned-vars counts every compound assignment as a write.
// - 4.par.1 - Kept. A parameter-default reading a body 'var' warns
//   temporal_dead_zone_a, where the spec makes it undeclared. It still warns,
//   and ESLint no-use-before-define likely does the same.
// - 5.lab.1 - Kept. A label shares the variable namespace, so a same-named
//   variable warns redefinition_a_b, as ESLint no-label-var.
// - 5.lab.1 - Kept. A label is allowed only on do, for, switch and while.
// - 5.lab.1 - Kept. A label read as a variable warns label_a and counts as a
//   use of the label, so it warns no unused_a as well.

        const id = name.id;
        let earlier;
        name_list.push(name);
        name.assigned = assigned;
        name.readonly = readonly;
        name.role = role;
        if (role === "variable") {
            name.arity = "variable";
        }
        if (!scope_declared) {
            return;
        }

// Declare a name into the current scope_declared's context. The role can be
// exception, label, parameter, or variable. We look for variable
// redefinition because it causes confusion.

// Reserved words may not be declared.

        if (syntax_dict[id] !== undefined && id !== "ignore") {

// test_cause:
// ["let undefined", "name_declare", "reserved_a", "undefined", 5]

            warn("reserved_a", name);
            return;
        }

// Has the name been declared in this context?

// PR-514 - Bugfix - Check <scope_declared>, which differs from <scope_block>
// for a var in a nested block. Else 'var bb' in an if-block replaced an
// earlier 'var bb', and a use between them warned temporal_dead_zone_a.

        earlier = scope_block.context[id] || scope_declared.context[id];
        if (earlier) {

// test_cause:
// ["let aa;(function aa(){})", "name_declare", "redefinition_a_b", "1", 18]
// ["let aa;function aa(){}", "name_declare", "redefinition_a_b", "1", 17]
// ["let aa;let aa", "name_declare", "redefinition_a_b", "1", 12]
// ["var aa;if(0){var aa}", "name_declare", "redefinition_a_b", "1", 18]

            warn("redefinition_a_b", name, id, earlier.line);
            return;
        }

// Has the name been declared in an outer context?

        block_stack.slice(1).some(function (scope_block) {
            earlier = scope_block.context[id];
            switch (Boolean(earlier) && role) {
            case "label":
                if (earlier.role !== "label") {

// test_cause:
// ["let aa;aa:while(0){}", "name_declare", "redefinition_a_b", "1", 8]

                    warn("redefinition_a_b", name, id, earlier.line);
                    earlier = undefined;
                }
                break;
            case false:
                break;
            default:
                if (earlier.role === "label") {

// test_cause:
// ["aa:while(0){let aa}", "name_declare", "redefinition_a_b", "1", 17]

                    warn("redefinition_a_b", name, id, earlier.line);
                    earlier = undefined;
                }
            }
            return earlier;
        });

// Declare it.

        scope_declared.context[id] = name;
        name.scope_declared = scope_declared;

// PR-516 - Bugfix - Record the function that owns <name>, since a let/const
// <scope_declared> may be a block inside it.

        name.scope_function = scope_function;
        if (!scope_declared.name_only) {

// PR-516 - Omit a named function expression's name from its declaring
// function. It sits in <scope_name>, a scope outside its own function.

            scope_report_push(scope_function, name);
        }

// Warn about variable redefinition.

        if (earlier && id === "ignore") {
            if (earlier.role === "variable") {

// test_cause:
// ["let ignore;(ignore)=>0", "name_declare", "redefinition_a_b", "1", 13]

                warn("redefinition_a_b", name, id, earlier.line);
            }
            return;
        }
        if (
            earlier &&
            role !== "parameter" &&
            (role !== "exception" || earlier.role !== "exception")
        ) {

// test_cause:
// ["for(let aa;;)let aa", "name_declare", "redefinition_a_b", "1", 18]
// ["
// function aa(){try{aa();}catch(aa){aa();}}
// ", "name_declare", "redefinition_a_b", "1", 31]
// ["function aa(){var aa}", "name_declare", "redefinition_a_b", "1", 19]
// ["let aa;do let aa;while(0)", "name_declare", "redefinition_a_b", "1", 15]
// ["let aa;do;while(0)let aa", "name_declare", "redefinition_a_b", "1", 23]
// ["let aa;for(let aa;;){}", "name_declare", "redefinition_a_b", "1", 16]
// ["
// let aa;if(0);else if(0)let aa
// ", "name_declare", "redefinition_a_b", "1", 28]
// ["let aa;if(0);else let aa", "name_declare", "redefinition_a_b", "1", 23]
// ["let aa;if(0)let aa", "name_declare", "redefinition_a_b", "1", 17]
// ["let aa;while(0)let aa", "name_declare", "redefinition_a_b", "1", 20]

            warn("redefinition_a_b", name, id, earlier.line);
            return;
        }
        if (
            option_dict.beta &&
            global_dict[id] &&
            role !== "parameter"
        ) {

// test_cause:
// ["let Array", "name_declare", "redefinition_global_a_b", "Array", 5]

            warn("redefinition_global_a_b", name, global_dict[id], id);
            return;
        }
    }

    function optional_chain(thing) {

// PR-514 - This function will return the '?.' token, or the '[' or '(' token
// marked <optional> after a '?.', of an unwrapped optional-chain ending at
// <thing>. The spec forbids such a chain as an assignment target, the callee
// of 'new' and the tag of a template.

        while (thing && !thing.wrapped) {
            if (thing.id === "?." || thing.optional === true) {
                return thing;
            }
            if (thing.arity !== "binary") {
                return;
            }
            switch (thing.id) {
            case "(":
            case "[":
                thing = thing.expression[0];
                break;
            case ".":
                thing = thing.expression;
                break;
            default:

// test_cause:
// ["aa+aa=0", "optional_chain", "(live)", "", 0]

                return;
            }
        }
    }

    function parse_expression(rbp, initial, mode_paren) {

// This is the heart of JSLINT, the Pratt parser. In addition to parsing, it
// is looking for ad hoc lint patterns. We add .fud_stmt to Pratt's model, which
// is like .nud_prefix except that it is only used on the first token of a
// statement. Having .fud_stmt makes it much easier to define statement-oriented
// languages like JavaScript. I retained Pratt's nomenclature.
// They are elements of the parsing method called Top Down Operator Precedence.

// .nud_prefix  Null denotation. The prefix handler.
// .fud_stmt    First null denotation. The statement handler.
// .led_infix   Left denotation. The infix/postfix handler.
//  lbp         Left binding power of infix operator. It tells us how strongly
//              the operator binds to the argument at its left.
//  rbp         Right binding power. Parser will continue consuming tokens while
//              next token's lbp > rbp.
//  initial     Whether first token has already been advanced. If falsy,
//              immediately calls advance().

// It processes a nud_prefix (variable, constant, prefix operator). It will then
// process leds (infix operators) until the bind powers cause it to stop (it
// consumes tokens until it meets a token whose lbp <= rbp). Specifically, it
// means that it collects all tokens that bind together before returning to the
// operator that called it. It returns the expression's parse tree.

// For example, "3 + 1 * 2 * 4 + 5"
// parses into
// {
//     "id": "+",
//     "expression": [
//         {
//             "id": "+",
//             "expression": [
//                 {
//                     "id": "(number)",
//                     "value": "3"
//                 },
//                 {
//                     "id": "*",
//                     "expression": [
//                         {
//                             "id": "*",
//                             "expression": [
//                                 {
//                                     "id": "(number)",
//                                     "value": "1"
//                                 },
//                                 {
//                                     "id": "(number)",
//                                     "value": "2"
//                                 }
//                             ]
//                         },
//                         {
//                             "id": "(number)",
//                             "value": "4"
//                         }
//                     ]
//                 }
//             ]
//         },
//         {
//             "id": "(number)",
//             "value": "5"
//         }
//     ]
// }

        let left;
        let the_operator;
        let the_symbol;

// Statements will have already advanced, so advance now only if the token is
// not the first of a statement.

        if (!initial) {
            the_operator = token_now;
            advance();
        }
        the_symbol = syntax_dict[token_now.id];
        if (the_symbol !== undefined && the_symbol.nud_prefix !== undefined) {

// test_cause:
// ["0", "parse_expression", "(live)", "", 0]

            left = the_symbol.nud_prefix();
        } else if (token_now.identifier) {

// test_cause:
// ["aa", "parse_expression", "(live)", "", 0]

            left = token_now;
            left.arity = "variable";
        } else {

// test_cause:
// ["!", "parse_expression", "unexpected_a", "(end)", 1]
// ["/./", "parse_expression", "unexpected_a", "/", 1]
// ["let aa=`${}`", "parse_expression", "unexpected_a", "}", 11]

            return stop("unexpected_a", token_now);
        }
        if (rbp >= 20 && left.id === "=>") {

// PR-519 - Bugfix - An arrow function as an operand, as in
// 'aa || ((bb) => cc)', needs its parens. Without them,
// 'aa || (bb) => cc' is a SyntaxError, like 'aa || bb => cc' below, warned at
// the arrow, or at the operator for an async arrow without await, which already
// warns at the arrow. 'new ((bb) => cc)()' throws.

            if (the_operator.id === "new") {

// test_cause:
// ["new((aa)=>0)", "parse_expression", "unexpected_a", "new", 1]

                warn("unexpected_a", the_operator);
            } else if (!left.wrapped) {

// test_cause:
// ["aa??(aa)=>0", "parse_expression", "wrap_subexpression_a_b", "??", 9]
// ["aa||(aa)=>0", "parse_expression", "wrap_subexpression_a_b", "||", 9]
// ["aa||async(aa)=>0", "parse_expression", "wrap_subexpression_a_b", "||", 3]

                warn(
                    "wrap_subexpression_a_b",
                    (
                        left.async === 1
                        ? the_operator
                        : left
                    ),
                    "=>",
                    the_operator.id
                );
            }
        }

// Parse/loop through each symbol in expression.

        while (true) {
            the_symbol = syntax_dict[token_nxt.id];
            if (
                the_symbol === undefined ||
                the_symbol.led_infix === undefined ||
                the_symbol.lbp <= rbp
            ) {
                break;
            }

// PR-514 - Bugfix - A line break before a postfix '++' or '--' ends the
// expression, since the spec forbids one there and inserts a ';'. So 'aa' then
// '++bb' on the next line is 'aa; ++bb', not 'aa++; bb'.

            if (
                (token_nxt.id === "++" || token_nxt.id === "--") &&
                token_nxt.line !== token_now.line
            ) {

// test_cause:
// ["
// aa
// ++aa
// ", "parse_expression", "(live)", "", 0]

                break;
            }
            if (token_nxt.id === "=>" && rbp >= 20 && left.identifier) {

// PR-519 - Bugfix - An arrow function is an AssignmentExpression, so as the
// operand of an operator tighter than '=', as in 'aa || bb => cc', it is a
// SyntaxError. Warn on its parameter, which suppresses wrap_fart_parameter,
// since '(bb) => cc' there is still invalid.

// test_cause:
// ["!aa=>0", "parse_expression", "wrap_subexpression_a_b", "!", 2]
// ["aa||aa=>0", "parse_expression", "wrap_subexpression_a_b", "||", 5]
// ["new aa=>0", "parse_expression", "wrap_subexpression_a_b", "new", 5]

                warn("wrap_subexpression_a_b", left, "=>", the_operator.id);
            }

// PR-519 - So does an arrow function as a left operand, as in
// '((aa) => bb) || cc' or '((aa) => bb)()'. Without them, as in
// '(aa) => {...}()', it is a SyntaxError. An assignment or '++' to it warns
// bad_assignment_a instead.

            if (
                left.id === "=>" &&
                !left.wrapped &&
                the_symbol.lbp > 20 &&
                token_nxt.id !== "++" &&
                token_nxt.id !== "--"
            ) {

// test_cause:
// ["
// /*jslint fart*/
// aa=(aa)=>{}()
// ", "parse_expression", "wrap_subexpression_a_b", "(", 8]

                warn("wrap_subexpression_a_b", left, "=>", token_nxt.id);
            }
            advance();
            left = the_symbol.led_infix(left);
        }
        if (rbp < 20 && left.id === "=>" && left.wrapped && !mode_paren) {

// PR-519 - An arrow function that is no operand needs no parens. Inside more
// parens, as in '(((aa) => bb))', <prefix_lparen> warns the extra pair instead.

// test_cause:
// ["aa=((aa)=>0)", "parse_expression", "unexpected_parens", "=>", 9]

            warn("unexpected_parens", left);
        }
        return left;
    }

    function parse_json() {
        let container;
        let is_dup;
        let name;
        let negative;
        switch (token_nxt.id) {
        case "(number)":
            if (!jslint_rgx_json_number.test(token_nxt.value)) {

// test_cause:
// ["[-0x0]", "parse_json", "unexpected_a", "0x0", 3]
// ["[0x0]", "parse_json", "unexpected_a", "0x0", 2]

                warn("unexpected_a");
            }
            advance("(number)");
            return token_now;
        case "(string)":
            if (token_nxt.quote !== "\"") {

// test_cause:
// ["['']", "parse_json", "unexpected_a", "'", 2]

                warn("unexpected_a", token_nxt, token_nxt.quote);
            }
            advance("(string)");
            return token_now;
        case "-":
            negative = token_nxt;
            negative.arity = "unary";
            advance("-");

// Recurse parse_json.

            negative.expression = parse_json();
            return negative;
        case "[":

// test_cause:
// ["[]", "parse_json", "(live)", "", 0]

            container = token_nxt;
            container.expression = [];
            advance("[");
            if (token_nxt.id !== "]") {
                while (true) {

// Recurse parse_json.

                    container.expression.push(parse_json());
                    if (token_nxt.id !== ",") {
                        break;
                    }
                    advance(",");
                }
            }
            advance("]", container);
            return container;
        case "false":
        case "null":
        case "true":

// test_cause:
// ["[false]", "parse_json", "(live)", "", 0]
// ["[null]", "parse_json", "(live)", "", 0]
// ["[true]", "parse_json", "(live)", "", 0]

            advance();
            return token_now;
        case "{":

// test_cause:
// ["{}", "parse_json", "(live)", "", 0]

            container = token_nxt;

// Explicit empty-object required to detect "__proto__".

            is_dup = empty();
            container.expression = [];
            advance("{");
            if (token_nxt.id !== "}") {

// JSON
// Parse/loop through each property in {...}.

                while (true) {
                    if (token_nxt.quote !== "\"") {

// test_cause:
// ["{...}", "parse_json", "unexpected_a", "...", 2]
// ["{0:0}", "parse_json", "unexpected_a", "0", 2]

                        warn(
                            "unexpected_a",
                            token_nxt,
                            token_nxt.quote
                        );
                    }
                    name = token_nxt;
                    advance("(string)");
                    if (is_dup[token_now.value] !== undefined) {

// test_cause:
// ["{\"aa\":0,\"aa\":0}", "parse_json", "duplicate_a", "aa", 9]

                        warn("duplicate_a", token_now);
                    } else if (token_now.value === "__proto__") {

// test_cause:
// ["{\"__proto__\":0}", "parse_json", "weird_property_a", "__proto__", 2]

                        warn("weird_property_a", token_now);
                    } else {
                        is_dup[token_now.value] = token_now;
                    }
                    advance(":");
                    container.expression.push(
                        Object.assign(

// Recurse parse_json.

                            parse_json(),
                            {
                                name_alias: name
                            }
                        )
                    );
                    if (token_nxt.id !== ",") {
                        break;
                    }
                    advance(",");
                }
            }
            advance("}", container);
            return container;
        default:

// test_cause:
// ["[-.0]", "parse_json", "unexpected_a", ".", 3]
// ["[...]", "parse_json", "unexpected_a", "...", 2]
// ["[.0]", "parse_json", "unexpected_a", ".", 2]
// ["[undefined]", "parse_json", "unexpected_a", "undefined", 2]

            return stop("unexpected_a");
        }
    }

    function parse_statement_block() {

// Parse a list of statements. Give a warning if an unreachable statement
// follows a disruptive statement.

        const statement_list = [];
        let a_statement;
        let disrupt = false;

// Parse/loop each statement until a statement-terminator is reached.

        while (true) {
            switch (token_nxt.id) {
            case "(end)":
            case "case":
            case "default":
            case "else":
            case "}":

// test_cause:
// [";", "parse_statement_block", "(live)", "", 0]
// ["case", "parse_statement_block", "(live)", "", 0]
// ["default", "parse_statement_block", "(live)", "", 0]
// ["else", "parse_statement_block", "(live)", "", 0]
// ["}", "parse_statement_block", "(live)", "", 0]

                return statement_list;
            }
            a_statement = parse_statement_single();
            statement_list.push(a_statement);
            if (disrupt) {

// test_cause:
// ["while(0){break;0}", "parse_statement_block", "unreachable_a", "0", 16]

                warn("unreachable_a", a_statement);
            }
            disrupt = a_statement.disrupt;
        }
    }

    function parse_statement_single() {

// Parse a statement. Any statement may have a label, but only four statements
// have use for one. A statement can be one of the standard statements, or
// an assignment expression, or an invocation expression.

        let first;
        let the_statement;
        let the_symbol;
        if (token_nxt.id === ";") {
            semicolon();
            return stmt_semicolon();
        }
        advance();
        if (token_now.identifier && token_nxt.id === ":") {
            the_statement = stmt_label();
            if (the_statement) {
                return the_statement;
            }
        }

// Parse the statement.

        first = token_now;
        first.statement = true;
        the_symbol = syntax_dict[first.id];
        if (
            the_symbol !== undefined &&
            the_symbol.fud_stmt !== undefined &&

// PR-318 - Bugfix - Fixes issues #316, #317 - dynamic-import().

            !(the_symbol.id === "import" && token_nxt.id === "(") &&

// PR-xxx - Allow variable named async to start a statement, like 'async.aa();'.

            !(the_symbol.id === "async" && token_nxt.id !== "function") &&

// PR-xxx - Allow 'for ({aa} = bb; ...)', where '{' cannot start a block.

            !(first.for_init && first.id === "{")
        ) {
            the_symbol.disrupt = false;
            the_symbol.statement = true;
            token_now.arity = "statement";
            the_statement = the_symbol.fud_stmt();
        } else {

// It is an expression statement.

            the_statement = parse_expression(0, true);
            if (
                the_statement.wrapped &&
                the_statement.id !== "(" &&

// PR-xxx - Allow object-destructuring-assignment '({aa} = ...);', which needs
// its parens.

                the_statement.expression?.[0]?.id !== "{"
            ) {

// test_cause:
// [" (0)", "parse_statement_single", "unexpected_a", "(", 2]
// ["(0)", "parse_statement_single", "unexpected_a", "(", 1]
// ["([aa]=0)", "parse_statement_single", "unexpected_a", "(", 1]
// ["(aa=0)", "parse_statement_single", "unexpected_a", "(", 1]

                warn("unexpected_a", first);
            }
            semicolon();
        }
        check_ordered_var(the_statement);
        return the_statement;
    }

    function postassign(id) {

// Create one of the postassign operators.

        const the_symbol = symbol(id, 155);
        the_symbol.led_infix = function (left) {
            token_now.expression = left;
            token_now.arity = "postassign";
            check_mutation(token_now.expression);
            return token_now;
        };
        return the_symbol;
    }

    function preassign(id) {

// Create one of the preassign operators.

        const the_symbol = symbol(id);
        the_symbol.nud_prefix = function () {
            const the_token = token_now;
            the_token.arity = "preassign";
            the_token.expression = parse_expression(150);
            check_mutation(the_token.expression);
            return the_token;
        };
        return the_symbol;
    }

    function prefix(id, f) {

// Create a prefix operator.

        const the_symbol = symbol(id);
        the_symbol.nud_prefix = function () {
            const the_token = token_now;
            the_token.arity = "unary";
            if (f) {
                return f();
            }
            the_token.expression = parse_expression(150);
            return the_token;
        };
        return the_symbol;
    }

    function prefix_assign_divide() {

// test_cause:
// [" /=", "prefix_assign_divide", "expected_a_b", "/=", 2]
// ["/=", "prefix_assign_divide", "expected_a_b", "/=", 1]

        return stop("expected_a_b", token_now, "/\\=", "/=");
    }

    function prefix_async() {
        const the_async = token_now;
        const the_function = token_nxt.fart || token_nxt;
        if (token_nxt.id !== "function" && !token_nxt.fart) {

// PR-xxx - Allow variable named async, like '[async] = aa'.

// test_cause:
// [";[async]=0", "prefix_async", "(live)", "", 0]

            the_async.arity = "variable";
            return the_async;
        }
        the_function.async = 1;
        token_nxt.arity = the_async.arity;
        if (token_nxt.fart && token_nxt.identifier) {

// PR-503 - Parse async fart (unwrapped).

            advance();
            advance("=>");

// test_cause:
// ["async aa=>0", "prefix_async", "(live)", "", 0]

            prefix_function(the_function, true, true);
        } else if (token_nxt.fart) {

// PR-414 - Parse async fart.

// test_cause:
// ["aa=async(bb)=>bb", "prefix_async", "(live)", "", 0]

            advance("(");
            prefix_function(the_function, true, false);
        } else {

// Parse async function.

            advance("function");
            prefix_function(the_function, false, false);
        }
        if (the_function.async === 1) {

// test_cause:
// ["
// async function aa(){}
// ", "prefix_async", "missing_await_statement", "function", 7]

            warn("missing_await_statement", the_function);
        }
        return the_function;
    }

    function prefix_await() {
        const the_await = token_now;

// PR-370 - Add top-level-await support.

        if (scope_function.async === 0 && scope_function !== token_global) {

// test_cause:
// ["function aa(){aa=await 0}", "prefix_await", "unexpected_a", "await", 18]
// ["function aa(){await 0}", "prefix_await", "unexpected_a", "await", 15]

            warn("unexpected_a", the_await);
        }
        if (scope_function.async === 1) {
            scope_function.async = 2;
        }
        the_await.expression = parse_expression(150);
        if (the_await.arity === "statement") {

// PR-405 - Bugfix - Fix expression after "await" mis-identified as statement.

            semicolon();
        }
        return the_await;
    }

    function prefix_destructure(
        scope_declared,
        role,
        readonly,
        name_list,
        the_function
    ) {
        const closer = (
            the_function
            ? ")"
            : token_now.id === "{"
            ? "}"
            : "]"
        );
        const is_assignment = scope_declared === undefined;
        const is_lbrace = closer === "}";
        const sub_list = [];
        const the_destructure = token_now;
        let optional;
        function name_parse() {

// This function will parse one target, then its optional default.

            const ii = name_list.length;
            const is_ellipsis = token_nxt.id === "...";
            let is_member = false;
            let key;
            let name;
            let value;
            if (is_ellipsis) {
                advance("...");
                token_nxt.ellipsis = true;
                if (token_nxt.id === "...") {

// test_cause:
// ["let[... ...]=0", "name_parse", "unexpected_a_after_b", "...", 9]

                    return stop(
                        "unexpected_a_after_b",
                        token_nxt,
                        token_nxt.id,
                        "..."
                    );
                }
            }
            name = token_nxt;
            key = name;
            if (is_lbrace && !is_ellipsis) {
                advance();
                if (key.id === "[") {

// PR-xxx - Allow property-names like '{[aa]: bb} = cc' and '{"a-b": aa} = cc'.
// A computed one goes into <name_list>, like a default.

// test_cause:
// ["let{[aa]:aa}=0", "name_parse", "(live)", "", 0]

                    value = parse_expression(0);
                    name_list.push({
                        expression: value,
                        id: "="
                    });
                    advance("]");
                    check_constant_key(key, value);
                } else {
                    survey(key);
                }
                if (!key.identifier || token_nxt.id === ":") {

// test_cause:
// ["let{aa:[aa]}=0", "name_parse", "(live)", "", 0]
// ["let{aa:{aa}}=0", "name_parse", "(live)", "", 0]

                    advance(":");
                    the_destructure.open = true;
                    name = token_nxt;
                }
            }
            if (
                (name.id === "[" || name.id === "{") &&
                !name.is_operand &&

// PR-xxx - The rest in braces takes no pattern. '({...{aa}} = bb)' is a
// SyntaxError.

                !(is_lbrace && is_ellipsis)
            ) {
                if (the_function?.id === "=>" && !option_dict.fart) {

// test_cause:
// ["([aa])=>0", "name_parse", "use_function_not_fart", "=>", 7]
// ["({aa})=>0", "name_parse", "use_function_not_fart", "=>", 7]

                    warn("use_function_not_fart", the_function);
                }

// test_cause:
// ["let[[aa]]=0", "name_parse", "(live)", "", 0]
// ["let[{aa}]=0", "name_parse", "(live)", "", 0]

                advance();
                prefix_destructure(
                    scope_declared,     // scope_declared
                    role,               // role
                    readonly,           // readonly
                    name_list,          // name_list
                    undefined           // the_function
                );
            } else {
                if (is_assignment && name === token_nxt) {

// PR-xxx - Allow member-expression like 'aa.bb' or 'aa[bb]' as target in
// destructuring-assignment '[aa.bb] = ...', which declares nothing.

// test_cause:
// [";[[aa][0]]=0", "name_parse", "(live)", "", 0]
// [";[aa.aa]=0", "name_parse", "(live)", "", 0]
// [";[aa[0]]=0", "name_parse", "(live)", "", 0]
// [";[aa]=0", "name_parse", "(live)", "", 0]

                    name = parse_expression(20);
                    is_member = name.arity !== "variable";
                } else if (name === token_nxt) {
                    if (!name.identifier) {

// test_cause:
// ["function aa(...0){}", "name_parse", "expected_identifier_a", "0", 16]
// ["function aa(0){}", "name_parse", "expected_identifier_a", "0", 13]
// ["function aa([0]){}", "name_parse", "expected_identifier_a", "0", 14]
// ["function aa({aa:0}){}", "name_parse", "expected_identifier_a", "0", 17]
// ["let[...0]=0", "name_parse", "expected_identifier_a", "0", 8]
// ["let[0]=0", "name_parse", "expected_identifier_a", "0", 5]
// ["let{...{aa}}=0", "name_parse", "expected_identifier_a", "{", 8]
// ["let{aa:...aa}=0", "name_parse", "expected_identifier_a", "...", 8]

                        return stop("expected_identifier_a", name);
                    }
                    advance();
                }
                if (is_member) {
                    check_mutation(name);
                    name_list.push(name);
                } else {
                    name_declare(
                        scope_declared,     // scope_declared
                        role,               // role
                        readonly,           // readonly
                        name_list,          // name_list
                        name,               // name

// 3.var.3 - Mark 'assigned', the variable, during destructuring.
// 4.par.3 - Mark 'assigned', the function-parameter, during destructuring.

                        true                // assigned
                    );
                    check_shorthand(key, name);
                    sub_list.push(name);
                }
            }
            if (token_nxt.id === "=") {
                if (is_ellipsis) {

// test_cause:
// ["let[...aa=0]=0", "name_parse", "unexpected_a", "=", 10]
// ["let{...aa=0}=0", "name_parse", "unexpected_a", "=", 10]

                    warn("unexpected_a", token_nxt);
                }

// test_cause:
// ["function aa([aa=aa]){}", "name_parse", "(live)", "", 0]
// ["function aa({aa=aa}){}", "name_parse", "(live)", "", 0]
// ["let[aa=bb]=0;let bb", "name_parse", "(live)", "", 0]
// ["let{aa=bb}=0;let bb", "name_parse", "(live)", "", 0]

                optional = the_function && name;
                advance("=");
                if (!the_function) {
                    the_destructure.open = true;
                }

// PR-xxx - Allow a default on any target, like '{aa: bb = 0}' or
// '{aa: {bb} = {}}'. It goes into <name_list> before the names of its target,
// under id "=", so that it is walked before them.

                name_list.splice(ii, 0, {
                    expression: parse_expression(0),
                    id: "="
                });
            } else if (optional) {

// test_cause:
// ["function aa(aa=0,...b){}", "name_parse", "required_a_optional_b", "aa", 21]
// ["function aa(aa=0,[bb]){}", "name_parse", "required_a_optional_b", "aa", 18]
// ["function aa(aa=0,bb){}", "name_parse", "required_a_optional_b", "aa", 18]
// ["function aa(aa=0,{bb}){}", "name_parse", "required_a_optional_b", "aa", 18]

                warn("required_a_optional_b", name, name.id, optional.id);
            }
            return is_ellipsis;
        }
        while (true) {
            while (
                !is_lbrace && !the_function && token_nxt.id === ","
            ) {

// PR-xxx - Allow more than one hole in a row, like '[aa, , , bb]'.

// test_cause:
// ["([,aa])=>0", "prefix_destructure", "(live)", "", 0]
// [";[,,aa]=0", "prefix_destructure", "(live)", "", 0]
// ["let[,aa]=0", "prefix_destructure", "(live)", "", 0]

                advance(",");
            }
            if (token_nxt.id === closer) {

// PR-xxx - Warn empty pattern '{} = aa' and trailing comma '{aa,} = bb', and do
// not stop.

// test_cause:
// ["function aa(aa,){}", "prefix_destructure", "unexpected_a", ",", 15]
// ["function aa({}){}", "prefix_destructure", "unexpected_a", "{", 13]
// ["let[,]=0", "prefix_destructure", "unexpected_a", ",", 5]
// ["let[]=0", "prefix_destructure", "unexpected_a", "[", 4]
// ["let{aa,}=0", "prefix_destructure", "unexpected_a", ",", 7]
// ["let{}=0", "prefix_destructure", "unexpected_a", "{", 4]

                warn("unexpected_a", token_now);
                break;
            }
            if (the_function) {
                the_function.parameter_count += 1;
            }

// test_cause:
// ["(,aa)=>0", "name_parse", "expected_identifier_a", ",", 2]

            if (name_parse()) {

// Break early from ellipsis.

                if (the_function) {
                    the_function.parameter_rest = true;
                }
                break;
            }
            if (token_nxt.id !== ",") {
                break;
            }
            advance(",");
        }
        if (the_function) {
            return the_destructure;
        }
        if (is_lbrace) {

// test_cause:
// [";({aa:bb,bb:aa}=0)", "check_ordered", "expected_a_b_before_c_d", "aa", 13]
// ["
// function aa({bb,aa}){}
// ", "check_ordered", "expected_a_b_before_c_d", "aa", 17]
// ["let[...{bb,aa}]=0", "check_ordered", "expected_a_b_before_c_d", "aa", 12]
// ["let{bb,aa}=0", "check_ordered", "expected_a_b_before_c_d", "aa", 8]

// PR-501 - Fix false-warning about ordering in nested-object-destructuring.

            check_ordered(role, sub_list);
        }
        advance(closer);
        return the_destructure;
    }

    function prefix_destructure_assignment(the_token) {

// This function will parse '[aa] = ...' or '{aa} = ...', from after its opener,
// into <the_token>, its '='.

        let element;
        the_token.name_list = [];       // 3. name_list for "[aa] = ..."

// PR-500 - Unify ES2015-destructure-logic. - [aa] = ...;

        element = prefix_destructure(
            undefined,                  // scope_declared
            "variable",                 // role
            false,                      // readonly
            the_token.name_list,        // name_list
            undefined                   // the_function
        );

// PR-514 - Walk defaults and member-targets as expressions, and leave only
// variables in <name_list> for <post_a_assignment> to look up.

        element.expression = the_token.name_list.filter(function (name) {
            return name.arity !== "variable";
        });
        the_token.name_list = the_token.name_list.filter(function (name) {
            return name.arity === "variable";
        });
        advance("=");
        symbol("=").led_infix(element);
        return the_token;
    }

    function prefix_ellipsis() {
        let after_ellipsis;
        advance("...");
        after_ellipsis = parse_expression(0);
        after_ellipsis.ellipsis = true;
        return after_ellipsis;
    }

    function prefix_fart() {

// test_cause:
// [" =>0", "prefix_fart", "expected_a_before_b", "=>", 2]
// ["=>0", "prefix_fart", "expected_a_before_b", "=>", 1]

        return stop("expected_a_before_b", token_now, "()", "=>");
    }

    function prefix_function(the_function, mode_fart, mode_fart_unwrapped) {
        const name = !mode_fart && token_nxt.identifier && token_nxt;

// PR-504 - Change scope from scope_function to scope_block:
// - function-declaration

        let scope_declared = scope_block;
        the_function = the_function || token_now;
        the_function.scope_name = {
            context: empty(),
            name_only: true
        };
        if (mode_fart) {

// PR-519 - An arrow-function sees the 'super' of its parent, so inherits
// <method> for <constant_super>.

            the_function.arity = "binary";
            the_function.method = scope_function.method;
        }
        if (the_function.arity === "statement") {

// A function statement must have a name that will be in the parent's scope.

            if (!token_nxt.identifier) {

// test_cause:
// ["function(){}", "prefix_function", "expected_identifier_a", "(", 9]

                return stop("expected_identifier_a", token_nxt);
            }

            if (scope_function.switch > 0 && scope_block.function_body) {

// PR-514 - Warn a function-declaration directly in a case, as ESLint
// no-case-declarations does. One nested in a block of the case already warns
// unexpected_a in <pre_s_function>.

// test_cause:
// ["
// switch(0){case 0:function aa(){}}
// ", "prefix_function", "var_switch", "function", 18]

                warn("var_switch", the_function);
            }
        } else {

// A function expression may have an optional name.

// PR-514 - Bugfix - Declare the name in <scope_name>, outside the function as
// in the spec, so a 'var' of that name in the body is a new binding.

            scope_declared = the_function.scope_name;
        }
        if (name) {
            advance();
            name_declare(

// 2.fun.1 - Mark 'declared', the function-name, during function-declaration.

                scope_declared,         // scope_declared
                "variable",             // role

// 2.fun.4 - Mark 'readonly', the function-name, during function-declaration.

                true,                   // readonly
                [],                     // name_list
                name,                   // name

// 2.fun.3 - Mark 'assigned', the function-name, during function-declaration.

                true                    // assigned
            );

// 2.fun.2 - Mark 'alive', the function-name, during function-declaration.

            name.alive = true;
        }

// Give the function properties for storing its names and for observing the
// depth of loops and switches.

        the_function.async = the_function.async || 0;
        the_function.finally = 0;
        the_function.level = scope_function.level + 1;
        the_function.loop = 0;

// PR-516 - Bugfix - Keep the name <property_parse> gives a method or accessor,
// 'aa' or 'get aa'. Else <anon> named it after the previous identifier.

        the_function.name = (
            name ||
            the_function.name ||
            (
                mode_fart_unwrapped
                ? "anonymous"
                : anon
            )
        );
        the_function.parameter_count = Number(Boolean(mode_fart_unwrapped));
        the_function.signature = (
            mode_fart_unwrapped
            ? token_prv.id
            : "("
        );
        the_function.switch = 0;
        the_function.try = 0;

// PR-384 - Relax warning "function_in_loop".
//
//         if (scope_function.loop > 0) {

// // test_cause:
// // ["while(0){aa.map(()=>0);}", "parse_fart", "function_in_loop", "=>", 19]
//
//             warn("function_in_loop", the_function);
//         }

// PR-504 - Add hidden scope_block for:
// - function-parameter

// Push the current function context and establish a new one.

        scope_block = scope_block_push(the_function.scope_name, false);
        scope_block = scope_block_push(the_function, true);
        scope_function = scope_function_push(the_function, true);

// Parse the parameter list.

        if (!mode_fart) {
            advance("(");
            token_now.arity = "function";
        }
        the_function.name_list = [];    // 2. name_list for "function (aa)"
        if (mode_fart_unwrapped) {

// test_cause:
// [" aa=>0", "prefix_function", "wrap_fart_parameter", "aa", 2]
// ["aa=>0", "prefix_function", "wrap_fart_parameter", "aa", 1]

            warn("wrap_fart_parameter", token_prv);
            name_declare(

// 4.par.1 - Mark 'declared', the function-parameter, if unwrapped.

                scope_function,         // scope_declared
                "parameter",            // role
                false,                  // readonly
                the_function.name_list, // name_list
                token_prv,              // name

// 4.par.3 - Mark 'assigned', the function-parameter, if unwrapped.

                true                    // assigned
            );
        } else {
            const lparen = token_now;
            let default_depth;
            let default_from;
            let default_megastring = false;
            let depth = 0;
            let signature = "";
            let token_before;
            if (token_nxt.id !== ")" && token_nxt.id !== "(end)") {

// PR-500 - Unify ES2015-destructure-logic. - function ([aa]) {...}

                prefix_destructure(

// 4.par.1 - Mark 'declared', the function-parameter, during destructuring.

                    scope_function,     // scope_declared
                    "parameter",        // role
                    false,              // readonly
                    the_function.name_list,     // name_list
                    the_function        // the_function
                );
            }
            advance(")");

// PR-516 - Bugfix - Copy <signature> from the source text of each token but
// comments, so it keeps default values. A space joins tokens apart in the
// source, except after an opener or before a comma or closer. A default value
// over 40 characters shows as an ellipsis, and so does one holding a
// megastring, whose tokens carry columns that do not match the source.

            for (const token of token_list.slice(lparen.nr, token_now.nr + 1)) {
                if (token.id !== "(comment)") {
                    const piece = (
                        (
                            token_before !== undefined &&
                            (
                                token_before.line !== token.line ||
                                token_before.thru < token.from
                            ) &&
                            !["(", "[", "{"].includes(token_before.id) &&
                            ![")", ",", "]", "}"].includes(token.id)
                        )
                        ? " "
                        : ""
                    ) + line_list[token.line].line_source.slice(
                        token.from,
                        token.thru
                    );
                    if ([")", "]", "}"].includes(token.id)) {
                        depth -= 1;
                    }

// A default value ends at a comma or a closer of its own depth.

                    if (
                        default_from !== undefined &&
                        (
                            depth < default_depth ||
                            (depth === default_depth && token.id === ",")
                        )
                    ) {
                        if (
                            default_megastring ||
                            signature.slice(default_from).trim().length > 40
                        ) {

// test_cause:
// ["function aa(bb=`cc`){return bb;}", "prefix_function", "(live)", "", 0]

                            signature = (
                                signature.slice(0, default_from) + " \u2026"
                            );
                        }
                        default_from = undefined;
                        default_megastring = false;
                    }
                    signature += piece;
                    if (token.id === "=" && default_from === undefined) {
                        default_depth = depth;
                        default_from = signature.length;
                    }
                    if (token.id === "`" && default_from !== undefined) {

// test_cause:
// ["function aa(bb=`cc`){return bb;}", "prefix_function", "(live)", "", 0]

                        default_megastring = true;
                    }
                    if (["${", "(", "[", "{"].includes(token.id)) {
                        depth += 1;
                    }
                    token_before = token;
                }
            }
            the_function.signature = signature;
        }
        if (mode_fart && !mode_fart_unwrapped) {
            advance("=>");
        }
        if (mode_fart && token_nxt.id !== "{") {

// The function's body is an expression.

// PR-384 - Bugfix - Fixes issue #379 - warn against naked-statement in fart.

            if (
                syntax_dict[token_nxt.id] &&
                syntax_dict[token_nxt.id].fud_stmt &&

// PR-xxx - Allow async and import to start an expression, like
// '() => async () => 0' and '() => import("aa")'.

                token_nxt.id !== "async" &&
                token_nxt.id !== "import"
            ) {

// test_cause:
// ["()=>delete aa", "prefix_function", "unexpected_a_after_b", "=>", 5]

                return stop(
                    "unexpected_a_after_b",
                    token_nxt,
                    token_nxt.id,
                    "=>"
                );
            }
            the_function.expression = parse_expression(0);
        } else if (mode_fart) {

// The function's body is a block.

            if (!option_dict.fart) {

// test_cause:
// ["()=>{}", "prefix_function", "use_function_not_fart", "=>", 3]

                warn("use_function_not_fart", the_function);
            }
            the_function.block = block("body");
        } else {
            the_function.block = block("body");
            if (
                the_function.arity === "statement" &&
                token_nxt.line === token_now.line &&
                !option_dict.white
            ) {

// PR-503 - Fix jslint unable to continue parsing 'function aa(){}0'.

// test_cause:
// ["function aa(){}0", "prefix_function", "expected_line_break_a_b", "0", 16]
// ["function aa(){}0;", "prefix_function", "expected_line_break_a_b", "0", 16]

                warn(
                    "expected_line_break_a_b",
                    token_nxt,
                    artifact(token_now),
                    artifact(token_nxt)
                );
            }
            if (
                token_nxt.id === "." ||
                token_nxt.id === "?."

// PR-459 - Allow destructuring-assignment after function-definition.

                // || token_nxt.id === "["
            ) {

// test_cause:
// [" function aa(){}\n .aa", "prefix_function", "unexpected_a", ".", 2]
// ["function aa(){}\n.aa", "prefix_function", "unexpected_a", ".", 1]
// ["function aa(){}\n?.aa", "prefix_function", "unexpected_a", "?.", 1]

                warn("unexpected_a");
            }
        }

// Check functions are ordered.

// PR-514 - Bugfix - Check only function-declarations, since a named
// function-expression is not hoisted. Check an arrow-function's block-body too.

// test_cause:
// ["
// ()=>{function bb(){}function aa(){}}
// ", "check_ordered", "expected_a_b_before_c_d", "aa", 30]

        check_ordered(
            "function",
            function_list.slice(
                function_list.indexOf(the_function) + 1
            ).map(function ({
                arity,
                level,
                name
            }) {
                return (
                    arity === "statement" &&
                    level === the_function.level + 1 &&
                    name
                );
            }).filter(function (name) {
                return option_dict.beta && name && name.id;
            })
        );

// Restore the previous context.

        scope_block = scope_block_pop();
        scope_block = scope_block_pop();
        scope_function = scope_function_pop();
        return the_function;
    }

    function prefix_lbrace() {

// PR-514 - Bugfix - <seen> maps a property-name to true, or to false if only
// an accessor has it. Accessor-keys like 'get aa' live apart in
// <seen_getset>, so a string-key named get aa cannot collide with them.

        const seen = empty();
        const seen_getset = empty();
        const the_brace = token_now;
        function property_method(name, full) {

// This function will parse the method or accessor named <full> at <name>.

            if (token_nxt.id !== "(") {

// PR-xxx - Bugfix - Stop on a name after an accessor's computed key, like
// '{get [aa] bb() {}}'.

// test_cause:
// ["aa={get [aa]aa(){}}", "property_method", "expected_a_b", "aa", 13]
// ["aa={get aa aa(){}}", "property_method", "expected_a_b", "aa", 12]
// ["aa={get aa.aa}", "property_method", "expected_a_b", ".", 11]
// ["aa={get aa}", "property_method", "expected_a_b", "}", 11]

                return stop("expected_a_b", token_nxt, "(", artifact());
            }
            return prefix_function(
                {
                    arity: "unary",
                    from: name.from,
                    id: "function",
                    line: name.line,
                    method: true,
                    name: full,
                    thru: name.from
                },
                false,
                false
            );
        }
        function property_parse() {
            let extra;
            let full;
            let id;
            let name = token_nxt;
            let value;
            if (!name.identifier && name.id === "`") {

// test_cause:
// ["aa={`aa`:0}", "property_parse", "unexpected_a", "`", 5]

                return stop("unexpected_a", name);
            }

// Issue #401 - Add ES2018-syntax for object-literal-spread-operator.

            if (!name.identifier && token_nxt.id === "...") {

// test_cause:
// ["aa={...aa}", "property_parse", "(live)", "", 0]

                value = prefix_ellipsis();
                return value;
            }
            advance();
            if (
                (name.id === "get" || name.id === "set") &&
                (
                    token_nxt.identifier ||
                    token_nxt.id === "(string)" ||
                    token_nxt.id === "["
                )
            ) {
                if (!option_dict.getset) {

// test_cause:
// ["aa={get aa(){}}", "property_parse", "unexpected_a", "get", 5]

                    warn("unexpected_a", name);
                }
                extra = name.id;
                name.getset = true;
                name = token_nxt;
                advance();
            }
            if (name.id === "[") {

// PR-519 - Add ES2015-feature computed property-name '{[aa]: bb}'. Its key is
// pushed before its value, for the walker. Neither gets <name_alias>, so
// <check_ordered> skips them, like a spread. A key on one line names a method
// in the report.

// test_cause:
// ["aa={[\naa]:0}", "property_parse", "(live)", "", 0]
// ["aa={[aa]:0}", "property_parse", "(live)", "", 0]

                value = parse_expression(0);
                the_brace.expression.push(value);
                advance("]");
                id = (
                    name.line === token_now.line
                    ? line_list[name.line].line_source.slice(
                        name.from,
                        token_now.thru
                    )
                    : "[]"
                );
                check_constant_key(name, value);
                if (typeof extra === "string" || token_nxt.id === "(") {

// test_cause:
// ["aa={[aa](){}}", "property_parse", "(live)", "", 0]
// ["aa={get [aa](){}}", "property_parse", "(live)", "", 0]

                    value = property_method(name, (
                        typeof extra === "string"
                        ? `${extra} ${id}`
                        : id
                    ));
                    value.extra = extra;
                    return value;
                }
                advance(":");
                return parse_expression(0);
            }
            if (typeof extra === "string") {

// PR-519 - Allow string-key accessor '{get "aa"() {}}', named 'get aa' like
// '{get aa() {}}', so either form catches a duplicate of the other.

// test_cause:
// ["aa={get \"a-a\"(){}}", "property_parse", "(live)", "", 0]

                id = survey(name);
                full = `${extra} ${id}`;
                if (seen_getset[full] === true || seen[id] === true) {

// test_cause:
// ["aa={aa:0,get \"aa\"(){}}", "property_parse", "duplicate_a", "aa", 14]
// ["aa={get aa(){},get aa(){}}", "property_parse", "duplicate_a", "aa", 20]

                    warn("duplicate_a", name);
                }
                seen[id] = false;
                seen_getset[full] = true;
            } else {
                id = survey(name);
                if (typeof seen[id] === "boolean") {

// test_cause:
// ["aa={aa,aa}", "property_parse", "duplicate_a", "aa", 8]

                    warn("duplicate_a", name);
                }
                seen[id] = true;
                full = id;
            }
            if (
                name.id === "(string)" &&
                (typeof extra === "string" || token_nxt.id === "(") &&
                jslint_rgx_identifier.test(id) &&
                id !== "function" &&
                (option_dict.nomen || !jslint_rgx_weird_property.test(id))
            ) {

// PR-519 - One way to name an accessor or a method: 'get aa' and 'aa()', not
// 'get "aa"' and '"aa"()' [owner]. A duplicate warns first, the worse of two on
// one token. A name that would warn weird_property_a, as '"_aa"()', or read
// as a function expression, '"function"()', keeps its quotes.

// test_cause:
// ["aa={\"aa\"(){}}", "property_parse", "expected_a_b", "\"aa\"", 5]
// ["aa={get \"aa\"(){}}", "property_parse", "expected_a_b", "\"aa\"", 9]

                warn("expected_a_b", name, id, `"${id}"`);
            }
            if (typeof extra === "string" || token_nxt.id === "(") {

// test_cause:
// ["aa={\"a-a\"(){}}", "property_parse", "(live)", "", 0]
// ["aa={aa()}", "property_parse", "(live)", "", 0]
// ["aa={get aa(){}}", "property_parse", "(live)", "", 0]

// PR-516 - Bugfix - Name an accessor 'get aa' in the report, not 'get'.

// PR-519 - Allow string-key method '{"aa"() {}}'.

                value = property_method(name, full);
                value.extra = extra;
            } else if (
                name.identifier &&
                (token_nxt.id === "}" || token_nxt.id === ",")
            ) {
                value = parse_expression(Infinity, true);
            } else {

// test_cause:
// ["aa={\"aa\":0}", "property_parse", "(live)", "", 0]

                advance(":");
                value = parse_expression(0);
                check_shorthand(name, value);
            }
            value.name_alias = name;
            return value;
        }
        the_brace.expression = [];
        if (the_brace.assignment) {

// PR-xxx - Add ES2015-feature object-destructuring-assignment '({aa} = ...);'.

            return prefix_destructure_assignment(the_brace.assignment);
        }
        if (token_nxt.id !== "}") {

// Parse/loop through each property in {...}.

            while (true) {
                the_brace.expression.push(property_parse());
                if (token_nxt.id !== ",") {
                    break;
                }
                advance(",");
                if (token_nxt.id === "}") {

// test_cause:
// ["aa={aa:0,}", "prefix_lbrace", "unexpected_a", ",", 9]

                    warn("unexpected_a", token_now);
                    break;
                }
            }
        }

// test_cause:
// ["aa={bb,aa}", "check_ordered", "expected_a_b_before_c_d", "aa", 8]

        check_ordered(
            "property",
            the_brace.expression.map(function ({
                name_alias
            }) {
                return name_alias;
            })
        );
        advance("}");
        return the_brace;
    }

    function prefix_lbracket() {
        const the_token = token_now;
        the_token.expression = [];
        if (the_token.assignment) {
            return prefix_destructure_assignment(the_token.assignment);
        }
        if (token_nxt.id !== "]") {

// Parse/loop through each element in [...].

            while (true) {
                if (!state.mode_json && token_nxt.id === "...") {

// test_cause:
// ["aa=[...aa]", "prefix_lbracket", "(live)", "", 0]

                    the_token.expression.push(prefix_ellipsis());

// Issue #401 - Regression - Allow multiple-ellipsis in array-literal.

                } else {
                    the_token.expression.push(parse_expression(10));
                }
                if (token_nxt.id !== ",") {
                    break;
                }
                advance(",");
                if (token_nxt.id === "]") {

// test_cause:
// ["aa=[0,]", "prefix_lbracket", "unexpected_a", ",", 6]

                    warn("unexpected_a", token_now);
                    break;
                }
            }
        }
        advance("]");
        return the_token;
    }

    function prefix_lparen() {
        let the_paren = token_now;
        let the_value;

// PR-385 - Bugfix - Fixes issue #382 - failure to detect destructured fart.

        if (token_now.fart) {
            return prefix_function(token_now.fart, true, false);
        }

// test_cause:
// ["(0)", "prefix_lparen", "(live)", "", 0]

        the_value = parse_expression(0, false, true);
        if (the_value.wrapped === true) {

// test_cause:
// [" ((0))", "prefix_lparen", "unexpected_a", "(", 2]
// ["((0))", "prefix_lparen", "unexpected_a", "(", 1]

            warn("unexpected_a", the_paren);
        }
        the_value.wrapped = true;
        advance(")", the_paren);
        return the_value;
    }

    function prefix_new() {
        const the_new = token_now;
        let right;
        right = parse_expression(160);

// PR-514 - Bugfix - In 'new aa`bb`()' the tagged-megastring belongs to the
// callee, 'new (aa`bb`)()', but '`' shares lbp 160 with the call's '(', so rbp
// 160 stops before it. Parse it, and any member after it, into the callee.

        while (token_nxt.id === "`") {
            advance("`");
            right = infix_grave(right);
            while ([".", "?.", "["].includes(token_nxt.id)) {
                advance();
                right = syntax_dict[token_now.id].led_infix(right);
            }
        }
        if (optional_chain(right)) {

// PR-514 - Bugfix - Rbp 160 lets an optional-chain into the callee, since '?.'
// binds at 170.

// test_cause:
// ["new aa?.aa()", "prefix_new", "unexpected_a", "?.", 7]

            warn("unexpected_a", optional_chain(right), "?.");
        }
        if (token_nxt.id !== "(") {

// test_cause:
// ["new aa", "prefix_new", "expected_a_before_b", "(end)", 6]

            warn("expected_a_before_b", token_nxt, "()", artifact());
        }
        the_new.expression = right;
        return the_new;
    }

    function prefix_tick(mode_tagged) {
        const the_tick = token_now;
        if (!mode_tagged) {
            warning_list.push(...the_tick.warning_list_untagged);
        }
        the_tick.value = [];
        the_tick.expression = [];
        if (token_nxt.id !== "`") {

// Parse/loop through each token in `${...}`.

            while (true) {
                advance("(string)");
                the_tick.value.push(token_now);
                if (token_nxt.id !== "${") {
                    break;
                }
                advance("${");

// test_cause:
// ["let aa=`${}`", "prefix_tick", "(live)", "", 0]

                the_tick.expression.push(parse_expression(0));
                advance("}");
            }
        }
        advance("`");
        return the_tick;
    }

    function prefix_void() {
        const the_void = token_now;

// test_cause:
// [" void 0", "prefix_void", "unexpected_a", "void", 2]
// ["void 0", "prefix_void", "unexpected_a", "void", 1]
// ["void", "prefix_void", "unexpected_a", "void", 1]

        warn("unexpected_a", the_void);

// PR-514 - Bugfix - Parse the operand at rbp 150, like every unary operator,
// since the spec reads 'void UnaryExpression'. At rbp 0, 'void aa ** 2', a
// SyntaxError, parsed as 'void (aa ** 2)'.

        the_void.expression = parse_expression(150);
        return the_void;
    }

    function semicolon() {

// Try to match a semicolon.

        if (token_nxt.id === ";") {
            advance(";");
        } else {

// test_cause:
// [" 0//c", "semicolon", "expected_a_after_b", "0", 2]
// ["0", "semicolon", "expected_a_after_b", "0", 1]

            warn_at(
                "expected_a_after_b",
                token_now.line,

// <thru> is EXCLUSIVE - one past the token's last char - so it marked the
// character AFTER <b>. At end of line the clamp pulled it back onto <b> and
// hid that; off end of line it did not. <expected_a_after_b> exists so the
// message names the character the marker covers, so mark <b> itself.

                token_now.thru - 1,
                ";",
                artifact(token_now)
            );
        }
        anon = "anonymous";
    }

    function stmt(id, fud_stmt) {

// Create a statement.

        const the_symbol = symbol(id);
        the_symbol.fud_stmt = fud_stmt;
        return the_symbol;
    }

    function stmt_break() {
        const the_break = token_now;
        let the_label;
        if (
            (scope_function.loop < 1 && scope_function.switch < 1) ||
            scope_function.finally > 0
        ) {

// test_cause:
// [" break", "stmt_break", "unexpected_a", "break", 2]
// ["break", "stmt_break", "unexpected_a", "break", 1]

            warn("unexpected_a", the_break);
        }
        the_break.disrupt = true;
        if (token_nxt.identifier && token_now.line === token_nxt.line) {
            block_stack.some(function (scope_block) {

// PR-514 - Bugfix - Stop at the function boundary, since 'break aa' cannot
// reach a label in an enclosing function, which is a SyntaxError.

                if (scope_block === scope_function) {
                    return true;
                }
                the_label = scope_block.context[token_nxt.id];
                if (the_label?.role !== "label") {
                    the_label = undefined;
                }
                if (the_label) {
                    the_label.used = true;
                    return true;
                }
            });
            if (!the_label) {

// test_cause:
// ["
// aa:while(0){(function(){while(0){break aa}}())}
// ", "stmt_break", "not_label_a", "aa", 40]
// ["aa:while(0){}break aa", "stmt_break", "not_label_a", "aa", 20]
// ["break aa", "stmt_break", "not_label_a", "aa", 7]

                warn("not_label_a", token_nxt);
            }
            the_break.label_break = token_nxt;
            advance();
        }
        semicolon();
        return the_break;
    }

    function stmt_continue() {
        const the_continue = token_now;
        if (scope_function.loop < 1 || scope_function.finally > 0) {

// test_cause:
// ["continue", "stmt_continue", "unexpected_a", "continue", 1]
// ["
// while(0){try{}finally{continue}}
// ", "stmt_continue", "unexpected_a", "continue", 23]

            warn("unexpected_a", the_continue);
        }
        check_not_top_level(the_continue);
        the_continue.disrupt = true;

// test_cause:
// ["
// function aa(){while(aa){continue;}}
// ", "stmt_continue", "unexpected_a", "continue", 25]

        warn("unexpected_a", the_continue);
        semicolon();
        return the_continue;
    }

    function stmt_debugger() {
        const the_debug = token_now;
        if (!option_dict.devel) {

// test_cause:
// [" debugger", "stmt_debugger", "unexpected_a", "debugger", 2]
// ["debugger", "stmt_debugger", "unexpected_a", "debugger", 1]

            warn("unexpected_a", the_debug);
        }
        semicolon();
        return the_debug;
    }

    function stmt_delete() {
        const the_token = token_now;
        const the_value = parse_expression(0);

// PR-514 - Bugfix - In 'delete aa[bb] || cc', the parse at rbp 0 swallows the
// '||'. Warn on the operator, not on a missing '.'. Rbp 150 would stop the
// lint on the leftover '|| cc'.

        if (
            ["&&", "??", "||"].includes(the_value.id) &&
            [".", "?.", "["].includes(the_value.expression[0].id) &&
            the_value.expression[0].arity === "binary"
        ) {

// test_cause:
// ["delete aa[aa]&&aa", "stmt_delete", "unexpected_a", "&&", 14]
// ["delete aa[aa]??aa", "stmt_delete", "unexpected_a", "??", 14]
// ["delete aa[aa]||aa", "stmt_delete", "unexpected_a", "||", 14]

            warn("unexpected_a", the_value);
        } else if (
            ![".", "?.", "["].includes(the_value.id) ||
            the_value.arity !== "binary"
        ) {

// test_cause:
// ["delete 0", "stmt_delete", "expected_a_b", "0", 8]
// ["delete 0;", "stmt_delete", "expected_a_b", "0", 8]

            warn("expected_a_b", the_value, ".", artifact(the_value));
        }
        the_token.expression = the_value;
        semicolon();
        return the_token;
    }

    function stmt_do() {
        const the_do = token_now;
        check_not_top_level(the_do);
        scope_function.loop += 1;
        the_do.block = block();
        advance("while");
        the_do.expression = condition();
        semicolon();
        if (the_do.block.disrupt === true) {

// test_cause:
// ["function aa(){ do{break}while(0)}", "stmt_do", "weird_loop", "do", 16]
// ["function aa(){do{break}while(0)}", "stmt_do", "weird_loop", "do", 15]

            warn("weird_loop", the_do);
        }
        scope_function.loop -= 1;
        return the_do;
    }

    function stmt_export() {
        let export_list = [];
        let the_export = token_now;
        let the_id;
        let the_name;
        let the_thing;

        the_export.expression = [];
        if (token_nxt.id === "default") {
            if (export_dict.default !== undefined) {

// test_cause:
// ["
// export default 0;export default 0
// ", "stmt_export", "duplicate_a", "default", 25]

                warn("duplicate_a");
            }
            advance("default");
            the_thing = parse_expression(0);
            if (
                the_thing.id !== "(" ||
                the_thing.expression[0].id !== "." ||
                the_thing.expression[0].expression.id !== "Object" ||
                the_thing.expression[0].name.id !== "freeze"
            ) {

// test_cause:
// ["export default {}", "stmt_export", "freeze_exports", "{", 16]

                warn("freeze_exports", the_thing);

// PR-301 - Bugfix - Fixes issues #282 - optional-semicolon.

            } else {

// test_cause:
// ["
// export default Object.freeze({})
// ", "semicolon", "expected_a_after_b", ")", 32]

                semicolon();
            }
            export_dict.default = the_thing;
            the_export.expression.push(the_thing);
        } else {

// PR-439 - Add grammar for "export async function ...".

            if (token_nxt.id === "function" || token_nxt.id === "async") {

// test_cause:
// ["export async function aa(){}", "stmt_export", "freeze_exports", "async", 8]
// ["export function aa(){}", "stmt_export", "freeze_exports", "function", 8]

                warn("freeze_exports");
                the_thing = parse_statement_single();
                the_name = the_thing.name;
                the_id = the_name.id;
                the_name.used = true;

// PR-517 - deadcode-confirmed - This duplicate is never shown. An earlier
// export of <the_id> needs it declared at top level, so declaring it again
// above warns redefinition_a_b on the same token first, and <warn> drops a
// second warning on one token.
//
// deadcode-revive - Check for the duplicate before <parse_statement_single>
// declares the name, or let a token carry more than one warning.
//
// if (export_dict[the_id] !== undefined) {
//     warn("duplicate_a", the_name);
// }

                export_dict[the_id] = the_thing;
                the_export.expression.push(the_thing);
                the_thing.statement = false;
                the_thing.arity = "unary";
            } else if (
                token_nxt.id === "var" ||
                token_nxt.id === "let" ||
                token_nxt.id === "const"
            ) {

// test_cause:
// ["export const", "stmt_export", "unexpected_a", "const", 8]
// ["export let", "stmt_export", "unexpected_a", "let", 8]
// ["export var", "stmt_export", "unexpected_a", "var", 8]

                warn("unexpected_a");
                parse_statement_single();
            } else if (token_nxt.id === "{") {

// test_cause:
// ["export {}", "stmt_export", "(live)", "", 0]

                advance("{");
                while (true) {
                    if (!token_nxt.identifier) {

// test_cause:
// ["export {}", "stmt_export", "expected_identifier_a", "}", 9]
// ["export {};", "stmt_export", "expected_identifier_a", "}", 9]

                        return stop("expected_identifier_a", token_nxt);
                    }
                    the_id = token_nxt.id;
                    export_list.push(token_nxt);
                    the_name = token_global.context[the_id];
                    if (the_name === undefined) {

// test_cause:
// ["export {aa}", "stmt_export", "unexpected_a", "aa", 9]

                        warn("unexpected_a");
                    } else {
                        the_name.used = true;
                        if (export_dict[the_id] !== undefined) {

// test_cause:
// ["let aa;export{aa,aa}", "stmt_export", "duplicate_a", "aa", 18]

                            warn("duplicate_a");
                        }
                        export_dict[the_id] = the_name;
                    }
                    advance();
                    the_export.expression.push(the_thing);
                    if (token_nxt.id !== ",") {
                        break;
                    }
                    advance(",");
                }

// PR-439 - Check exported properties are ordered.

// test_cause:
// ["
// let aa;let bb;export {bb, aa};
// ", "check_ordered", "expected_a_b_before_c_d", "aa", 27]

                check_ordered("export", export_list);
                advance("}");
                semicolon();
            } else {

// test_cause:
// ["export", "stmt_export", "unexpected_a", "(end)", 6]

                return stop("unexpected_a");
            }
        }
        state.mode_module = true;
        return the_export;
    }

    function stmt_for() {
        const for_await = token_nxt.id === "await";
        const name_list = [];
        const the_for = token_now;
        let the_operator;
        let the_variable;
        check_not_top_level(the_for);
        scope_function.loop += 1;

// PR-504 - Add hidden scope_block for:
// - for-variable

        scope_block = scope_block_push(the_for, true);

// PR-508 - Add ES2018-feature Asynchronous Iteration - for await...of.

        if (for_await) {
            if (the_for.for_semicolon) {

// test_cause:
// ["
// function aa(){for await(;;){}}
// ", "stmt_for", "expected_a", "for await...of", 15]

                warn("expected_a", the_for, "for await...of");
            }
            if (scope_function.async === 0 && scope_function !== token_global) {

// test_cause:
// ["()=>{for await(aa of aa){}}", "stmt_for", "unexpected_a", "await", 10]

                warn("unexpected_a", token_nxt);
            }
            if (scope_function.async === 1) {

// test_cause:
// ["async function aa(bb){for await(aa of bb){}}", "stmt_for", "(live)", "", 0]

                scope_function.async = 2;
            }
            advance("await");
        }
        advance("(");
        if (the_for.for_semicolon) {
            switch (token_nxt.id) {
            case ";":

// test_cause:
// ["for(;;){}", "stmt_for", "expected_a_b", "for (;", 5]

                warn("expected_a_b", token_nxt, "while (", "for (;");
                break;
            case "const":
            case "var":

// test_cause:
// ["for(const aa;;){}", "stmt_for", "expected_a_b", "const", 5]
// ["for(var aa;;){}", "stmt_for", "expected_a_b", "var", 5]

                warn("expected_a_b", token_nxt, "let", token_nxt.id);
                break;
            case "let":

// test_cause:
// ["for(let aa;;){}", "stmt_for", "(live)", "", 0]

                break;
            default:

// test_cause:
// ["for(aa;;){}", "stmt_for", "expected_a", "let", 5]

                warn("expected_a", token_nxt, "let");
            }
            token_nxt.for_init = true;
            the_for.for_semicolon[0] = parse_statement_single();

// PR-409 - jquery - Tolerate comma-expression in for_init `for(ii=0,jj=0;;)`.

            while (token_nxt.id === ",") {

// test_cause:
// ["for(aa=0,bb=0;;){}", "stmt_for", "(live)", "", 0]

                advance(",");
                parse_expression(0);
                semicolon();
            }
            token_nxt.for_init = true;
            if (token_nxt.id === ";") {

// test_cause:
// ["for(;;){}", "stmt_for", "unexpected_a", ";", 6]
// ["for({aa:1}.bb=0;;){}", "stmt_for", "unexpected_a", ";", 17]

                warn("unexpected_a", token_nxt);
            } else {
                the_for.for_semicolon[1] = parse_expression(0);
            }
            advance(";");
            token_nxt.for_init = true;
            if (token_nxt.id === ")") {

// test_cause:
// ["for(;;){}", "stmt_for", "unexpected_a", ")", 7]

                warn("unexpected_a", token_nxt);
            } else {
                the_for.for_semicolon[2] = parse_expression(0);
            }
        } else {
            switch (token_nxt.id) {
            case "const":
            case "let":

// test_cause:
// ["for(const aa in aa){}", "stmt_for", "(live)", "", 0]
// ["for(const aa of aa){}", "stmt_for", "(live)", "", 0]
// ["for(let aa in aa){}", "stmt_for", "(live)", "", 0]
// ["for(let aa of aa){}", "stmt_for", "(live)", "", 0]

                break;
            case "var":

// test_cause:
// ["for(var aa in aa){}", "stmt_for", "expected_a_b", "var", 5]
// ["for(var aa of aa){}", "stmt_for", "expected_a_b", "var", 5]

                warn("expected_a_b", token_nxt, "const or let", "var");
                break;
            default:

// test_cause:
// ["for(aa in aa){}", "stmt_for", "expected_a", "const or let", 5]
// ["for(aa of aa){}", "stmt_for", "expected_a", "const or let", 5]

                warn("expected_a", token_nxt, "const or let");
            }
            token_nxt.for_init = true;
            switch (token_nxt.id) {
            case "const":
            case "let":
            case "var":
                the_variable = parse_statement_single();
                the_for.for_of = the_variable;
                the_operator = the_variable.operator;
                break;
            default:

// PR-514 - Bugfix - Parse the target at rbp 110, which stops before 'in' and
// 'of', then their right side at rbp 0, as the spec does. Parsing the whole
// head at rbp 0 let a looser operator like '||' in 'for (aa in bb || cc)'
// wrap the 'in' node, and the lint stopped.

                if (
                    (token_nxt.id === "[" || token_nxt.id === "{") &&
                    !token_nxt.is_operand
                ) {

// PR-xxx - Allow a destructuring-pattern as target, like
// 'for ({aa = 0} of bb)'.

// test_cause:
// ["for([,aa]of aa){}", "stmt_for", "(live)", "", 0]
// ["for({aa=0}of aa){}", "stmt_for", "(live)", "", 0]

                    advance();
                    the_variable = prefix_destructure(
                        undefined,      // scope_declared
                        "variable",     // role
                        false,          // readonly
                        name_list,      // name_list
                        undefined       // the_function
                    );
                    the_variable.expression = name_list;
                } else {
                    the_variable = parse_expression(110);
                }
                if (token_nxt.id !== "in" && token_nxt.id !== "of") {

// test_cause:
// ["for(aa 0){}", "stmt_for", "expected_a_b", "0", 8]
// ["for(aa=aa){}", "stmt_for", "expected_a_b", "=", 7]

                    return stop(
                        "expected_a_b",
                        token_nxt,
                        "of",
                        artifact(token_nxt)
                    );
                }
                advance();
                the_operator = token_now;
                the_operator.arity = "binary";
                the_operator.expression = [the_variable, parse_expression(0)];
                the_variable = the_operator;
                the_for.for_of = the_variable;
            }
            the_variable.for_init = true;
            switch (the_operator.id) {
            case "in":
                if (for_await) {

// test_cause:
// ["for await(aa in aa){}", "stmt_for", "expected_a_b", "in", 14]

                    warn("expected_a_b", the_operator, "of", "in");
                }

// PR-514 - Suggest 'for...of Object.keys', since a plain object is not
// iterable, so a bare 'for...of' would throw a TypeError.

// test_cause:
// ["function aa(){for(aa in aa){}}", "stmt_for", "expected_a_b", "for in", 15]
// ["
// function aa(){for(const aa in aa){}}
// ", "stmt_for", "expected_a_b", "for in", 15]
// ["
// function aa(){for(let aa in aa){}}
// ", "stmt_for", "expected_a_b", "for in", 15]
// ["
// function aa(){for(var aa in aa){}}
// ", "stmt_for", "expected_a_b", "for in", 15]

                warn("expected_a_b", the_for, "for...of Object.keys", "for in");
                break;

// PR-504 - Add ES2015-feature for..of.

            case "of":

// test_cause:
// ["for(aa of aa){}", "stmt_for", "(live)", "", 0]
// ["for(aa of aa||aa){}", "stmt_for", "(live)", "", 0]
// ["for(const aa of aa){}", "stmt_for", "(live)", "", 0]
// ["for(let aa of aa){}", "stmt_for", "(live)", "", 0]
// ["for(var aa of aa){}", "stmt_for", "(live)", "", 0]

                the_operator.for_init = true;
                break;
            default:

// test_cause:
// ["for(const aa=aa){}", "stmt_for", "expected_a_b", "=", 13]
// ["for(let aa=aa){}", "stmt_for", "expected_a_b", "=", 11]
// ["for(var aa=aa){}", "stmt_for", "expected_a_b", "=", 11]

                return stop(
                    "expected_a_b",
                    the_operator,
                    "of",
                    the_operator.id
                );
            }
        }
        advance(")");
        the_for.block = block();
        if (the_for.block.disrupt === true) {

// test_cause:
// ["
// /*jslint for*/
// function aa(bb,cc){for(0;0;0){break;}}
// ", "stmt_for", "weird_loop", "for", 20]

            warn("weird_loop", the_for);
        }
        scope_block = scope_block_pop();
        scope_function.loop -= 1;
        return the_for;
    }

    function stmt_if() {
        const the_if = token_now;
        let the_else;
        the_if.expression = condition();
        the_if.block = block();
        if (token_nxt.id === "else") {
            advance("else");
            the_else = token_now;
            the_if.else = (
                token_nxt.id === "if"
                ? parse_statement_single()
                : block()
            );

// test_cause:
// ["if(0){0}else if(0){0}", "stmt_if", "(live)", "", 0]
// ["if(0){0}else{0}", "stmt_if", "(live)", "", 0]

            if (the_if.block.disrupt === true) {
                if (the_if.else.disrupt === true) {

// test_cause:
// ["if(0){break}else{break}", "stmt_if", "(live)", "", 0]

                    the_if.disrupt = true;
                } else {

// test_cause:
// ["if(0){break;}else{}", "stmt_if", "unexpected_a", "else", 14]

                    warn("unexpected_a", the_else);
                }
            }
        }
        return the_if;
    }

    function stmt_import() {
        const the_import = token_now;
        let name;
        the_import.name_list = [];      // 4. name_list for "import ..."
        state.mode_module = true;
        while (true) {

// PR-436 - Add grammar for side-effect import-statement.

            if (token_nxt.id === "(string)") {

// test_cause:
// ["import \"aa\"", "stmt_import", "expected_a_b", "aa", 8]

                warn("expected_a_b", token_nxt, "{", artifact());
                advance();
                semicolon();
                return the_import;
            }
            if (token_nxt.id === "*") {
                advance("*");
                advance("as");
                if (!token_nxt.identifier) {

// test_cause:
// ["import * as", "stmt_import", "expected_identifier_a", "(end)", 11]

                    return stop("expected_identifier_a", token_nxt);
                }
            }
            if (token_nxt.identifier) {
                name = token_nxt;
                advance();
                if (name.id === "ignore") {

// test_cause:
// ["import ignore from \"aa\"", "stmt_import", "unexpected_a", "ignore", 8]

                    warn("unexpected_a", name);
                }
                name_declare(

// 1.imp.1 - Mark 'declared', the import-name, during import-statement.

                    scope_function,     // scope_declared
                    "variable",         // role

// 1.imp.4 - Mark 'readonly', the import-name, during import-statement.

                    true,               // readonly
                    the_import.name_list,       // name_list
                    name,               // name

// 1.imp.3 - Mark 'assigned', the import-name, during import-statement.

                    true                // assigned
                );
            } else {
                advance("{");
                if (token_nxt.id !== "}") {
                    while (true) {
                        if (!token_nxt.identifier) {

// test_cause:
// ["import {", "stmt_import", "expected_identifier_a", "(end)", 8]

                            return stop("expected_identifier_a", token_nxt);
                        }
                        name = token_nxt;
                        advance();
                        if (token_nxt.id === "as") {
                            advance("as");
                            if (!token_nxt.identifier) {

// test_cause:
// ["import {aa as 0}", "stmt_import", "expected_identifier_a", "0", 15]

                                return stop("expected_identifier_a", token_nxt);
                            }
                            name = token_nxt;
                            advance();
                        }
                        if (name.id === "ignore") {

// test_cause:
// ["import {ignore} from \"aa\"", "stmt_import", "unexpected_a", "ignore", 9]

                            warn("unexpected_a", name);
                        }
                        name_declare(

// 1.imp.1 - Mark 'declared', the import-name, during import-statement.

                            scope_function,     // scope_declared
                            "variable", // role

// 1.imp.4 - Mark 'readonly', the import-name, during import-statement.

                            true,       // readonly
                            the_import.name_list,       // name_list
                            name,       // name

// 1.imp.3 - Mark 'assigned', the import-name, during import-statement.

                            true        // assigned
                        );
                        if (token_nxt.id !== ",") {
                            break;
                        }

// test_cause:
// ["import {aa,bb} from \"aa\"", "stmt_import", "(live)", "", 0]

                        advance(",");
                    }
                }
                advance("}");
            }

// PR-347 - Disable warning "unexpected_directive_a".
//
//         if (typeof state.mode_module === "object") {
//
// // test_cause:
// // ["
// // /*global aa*/
// // import aa from "aa"
// // ", "stmt_import", "unexpected_directive_a", "global", 1]
//
//             warn(
//                 "unexpected_directive_a",
//                 state.mode_module,
//                 state.mode_module.directive
//             );
//         }

            if (token_nxt.id !== ",") {
                break;
            }

// test_cause:
// ["import aa,{bb} from \"aa\"", "stmt_import", "(live)", "", 0]

            advance(",");
        }
        advance("from");
        advance("(string)");
        the_import.import = token_now;
        if (!jslint_rgx_module.test(token_now.value)) {

// test_cause:
// ["import aa from \"!aa\"", "stmt_import", "bad_module_name_a", "!aa", 16]

            warn("bad_module_name_a", token_now);
        }
        import_list.push(token_now.value);

// Issue #495 - Add ES2025-syntax "import ... with {...}".

        if (token_nxt.id === "with") {

// test_cause:
// ["import aa from \"aa\" with {}", "stmt_import", "(live)", "", 0]

            advance("with");
            advance("{");
            prefix_lbrace();
        }
        semicolon();
        return the_import;
    }

    function stmt_label() {
        const the_label = token_now;
        let the_statement;
        if (the_label.id === "ignore") {

// test_cause:
// [" ignore:", "stmt_label", "unexpected_a", "ignore", 2]
// ["ignore:", "stmt_label", "unexpected_a", "ignore", 1]

            warn("unexpected_a", the_label);
        }
        advance(":");
        switch (token_nxt.id) {
        case "do":
        case "for":
        case "switch":
        case "while":

// test_cause:
// ["aa:do", "stmt_label", "(live)", "", 0]
// ["aa:for", "stmt_label", "(live)", "", 0]
// ["aa:switch", "stmt_label", "(live)", "", 0]
// ["aa:while", "stmt_label", "(live)", "", 0]

            break;
        default:

// test_cause:
// ["()=>{aa:0}", "stmt_label", "unexpected_label_a", "aa", 6]
// [";{aa:0}", "stmt_label", "unexpected_label_a", "aa", 3]
// ["aa:", "stmt_label", "unexpected_label_a", "aa", 1]
// ["aa:0", "stmt_label", "unexpected_label_a", "aa", 1]
// ["aa:0?0:0", "stmt_label", "unexpected_label_a", "aa", 1]
// ["aa:bb:0", "stmt_label", "unexpected_label_a", "aa", 1]

            warn("unexpected_label_a", the_label);
            advance();
            return;
        }

// PR-504 - Add hidden scope_block for:
// - label-name

        scope_block = scope_block_push(the_label, true);
        name_declare(

// 5.lab.1 - Mark 'declared', the label-name, before control-flow-block.

            scope_block,        // scope_declared
            "label",            // role

// 5.lab.4 - Mark 'readonly', the label-name, before control-flow-block.

            true,               // readonly
            [],                 // name_list
            the_label,          // name

// 5.lab.3 - Mark 'assigned', the label-name, before control-flow-block.

            true                // assigned
        );

// 5.lab.2 - Mark 'alive', the label-name, before control-flow-block.

        the_label.alive = true;
        the_statement = parse_statement_single();
        the_statement.label_name = the_label;
        check_ordered_var(the_statement);
        scope_block = scope_block_pop();
        return the_statement;
    }

    function stmt_lbrace() {

// test_cause:
// [";{aa}=0", "stmt_lbrace", "naked_block", "{", 2]
// [";{}", "stmt_lbrace", "naked_block", "{", 2]
// ["class aa{}", "stmt_lbrace", "naked_block", "{", 9]

        warn("naked_block", token_now);
        return block("naked");
    }

    function stmt_return() {
        const the_return = token_now;
        check_not_top_level(the_return);
        if (scope_function.finally > 0) {

// test_cause:
// ["
// function aa(){try{}finally{return;}}
// ", "stmt_return", "unexpected_a", "return", 28]

            warn("unexpected_a", the_return);
        }
        the_return.disrupt = true;
        if (token_nxt.id !== ";" && the_return.line === token_nxt.line) {
            the_return.expression = parse_expression(10);
        }
        semicolon();
        return the_return;
    }

    function stmt_semicolon() {

// test_cause:
// [" ;0", "stmt_semicolon", "unexpected_a", ";", 2]
// [";", "stmt_semicolon", "unexpected_a", ";", 1]

        warn("unexpected_a", token_now);
        return token_now;
    }

    function stmt_switch() {
        const the_cases = [];
        const the_switch = token_now;
        let dups = [];
        let exp;
        let last;
        let parsed_block;
        let the_case;
        let the_default;
        let the_disrupt = true;
        let the_last;
        function is_dup(thing) {
            return is_equal(thing, exp);
        }
        check_not_top_level(the_switch);
        if (scope_function.finally > 0) {

// test_cause:
// ["
// function aa(){try{}finally{switch(0){}}}
// ", "stmt_switch", "unexpected_a", "switch", 28]

            warn("unexpected_a", the_switch);
        }
        scope_function.switch += 1;
        advance("(");
        the_switch.expression = parse_expression(0);
        the_switch.block = the_cases;
        advance(")");
        advance("{");
        while (true) {

// Loop through cases with breaks.

            the_case = token_nxt;
            the_case.arity = "statement";
            the_case.expression = [];
            while (true) {

// Loop through fallthrough cases.

                advance("case");
                token_now.switch = true;
                exp = parse_expression(0);
                if (dups.some(is_dup)) {

// test_cause:
// ["
// switch(0){case 0:break;case 0:break}
// ", "stmt_switch", "unexpected_a", "0", 29]

                    warn("unexpected_a", exp);
                }
                dups.push(exp);
                the_case.expression.push(exp);
                advance(":");
                if (token_nxt.id !== "case") {
                    break;
                }
            }

// test_cause:
// ["
// switch(0){case 1:case 0:break;}
// ", "check_ordered_case", "expected_a_b_before_c_d", "case-number", 23]
// ["
// switch(0){case "aa":case 0:break;}
// ", "check_ordered_case", "expected_a_b_before_c_d", "case-number", 26]
// ["
// switch(0){case "bb":case "aa":break;}
// ", "check_ordered_case", "expected_a_b_before_c_d", "aa", 26]
// ["
// switch(0){case aa:case "aa":break;}
// ", "check_ordered_case", "expected_a_b_before_c_d", "aa", 24]
// ["
// switch(0){case bb:case aa:break;}
// ", "check_ordered_case", "expected_a_b_before_c_d", "aa", 24]

            check_ordered_case(the_case.expression);
            parsed_block = parse_statement_block();
            if (parsed_block.length < 1) {

// test_cause:
// ["
// switch(0){case 0:default:}
// ", "stmt_switch", "expected_statements_a", "default", 18]
// ["switch(0){case 0:}", "stmt_switch", "expected_statements_a", "}", 18]

                warn("expected_statements_a");

// PR-359 - Bugfix - Fixes issue #358 - switch-statement crashes jslint.

                break;
            }
            the_case.block = parsed_block;
            the_cases.push(the_case);
            last = parsed_block[parsed_block.length - 1];
            if (last.disrupt) {
                if (last.id === "break" && last.label_break === undefined) {
                    the_disrupt = false;
                }
            } else {

// test_cause:
// ["switch(0){case 0:;}", "stmt_switch", "expected_a_before_b", "}", 19]

                warn("expected_a_before_b", token_nxt, "break;", artifact());
            }
            if (token_nxt.id !== "case") {
                break;
            }
        }

// test_cause:
// ["
// switch(0){case 1:break;case 0:break;}
// ", "check_ordered_case", "expected_a_b_before_c_d", "case-number", 29]
// ["
// switch(0){case "aa":break;case 0:break;}
// ", "check_ordered_case", "expected_a_b_before_c_d", "case-number", 32]
// ["
// switch(0){case "bb":break;case "aa":break;}
// ", "check_ordered_case", "expected_a_b_before_c_d", "aa", 32]
// ["
// switch(0){case aa:break;case "aa":break;}
// ", "check_ordered_case", "expected_a_b_before_c_d", "aa", 30]
// ["
// switch(0){case bb:break;case aa:break;}
// ", "check_ordered_case", "expected_a_b_before_c_d", "aa", 30]

        check_ordered_case(the_cases.map(function ({
            expression
        }) {
            return expression[0];
        }));
        dups = undefined;
        if (token_nxt.id === "default") {
            the_default = token_nxt;
            advance("default");
            token_now.switch = true;
            advance(":");
            the_switch.else = parse_statement_block();
            if (the_switch.else.length < 1) {

// test_cause:
// ["
// switch(0){case 0:break;default:}
// ", "stmt_switch", "unexpected_a", "default", 24]

                warn("unexpected_a", the_default);
                the_disrupt = false;
            } else {
                the_last = the_switch.else[
                    the_switch.else.length - 1
                ];
                if (
                    the_last.id === "break" &&
                    the_last.label_break === undefined
                ) {

// test_cause:
// ["
// switch(0){case 0:break;default:break;}
// ", "stmt_switch", "unexpected_a", "break", 32]

                    warn("unexpected_a", the_last);
                    the_last.disrupt = false;
                }
                the_disrupt = the_disrupt && the_last.disrupt;
            }
        } else {
            the_disrupt = false;
        }
        advance("}", the_switch);
        scope_function.switch -= 1;
        the_switch.disrupt = the_disrupt;
        return the_switch;
    }

    function stmt_throw() {
        const the_throw = token_now;
        the_throw.disrupt = true;
        the_throw.expression = parse_expression(10);
        semicolon();
        if (scope_function.try > 0) {

// test_cause:
// ["try{throw 0}catch(){}", "stmt_throw", "unexpected_a", "throw", 5]

            warn("unexpected_a", the_throw);
        }
        return the_throw;
    }

    function stmt_try() {
        const the_try = token_now;
        let ignored;
        let the_catch;
        let the_disrupt;
        if (scope_function.try > 0) {

// test_cause:
// ["try{try{}catch(){}}catch(){}", "stmt_try", "unexpected_a", "try", 5]

            warn("unexpected_a", the_try);
        }
        scope_function.try += 1;
        if (token_nxt.id !== "{") {

// test_cause:
// ["try", "stmt_try", "expected_a_b", "(end)", 3]

            return stop("expected_a_b", token_nxt, "{", artifact());
        }
        the_try.block = block();
        the_disrupt = the_try.block.disrupt;
        if (token_nxt.id === "catch") {
            ignored = "ignore";
            the_catch = token_nxt;
            the_try.catch = the_catch;
            the_catch.name_list = [];   // 6. name_list for "catch ({aa})"
            advance("catch");

// PR-504 - Add hidden scope_block for:
// - catch-variable

            scope_block = scope_block_push(the_catch, true);
            if (token_nxt.id === "(") {
                advance("(");
                if (token_nxt.id === "[" || token_nxt.id === "{") {

// PR-xxx - Allow destructured catch-variable 'catch ({aa})'.

// test_cause:
// ["try{}catch([aa]){}", "stmt_try", "(live)", "", 0]

                    ignored = undefined;
                    advance();
                    prefix_destructure(
                        scope_block,            // scope_declared
                        "exception",            // role
                        true,                   // readonly
                        the_catch.name_list,    // name_list
                        undefined               // the_function
                    );
                } else {
                    if (!token_nxt.identifier) {

// test_cause:
// ["try{}catch(){}", "stmt_try", "expected_identifier_a", ")", 12]

                        return stop("expected_identifier_a", token_nxt);
                    }
                    if (token_nxt.id !== "ignore") {
                        ignored = undefined;
                        name_declare(

// 3.cat.1 - Mark 'declared', the catch-variable, before catch-block.

                            scope_block,    // scope_declared
                            "exception",    // role

// 3.cat.4 - Mark 'readonly', the catch-variable, before catch-block.

                            true,           // readonly
                            the_catch.name_list,    // name_list
                            token_nxt,      // name

// 3.cat.3 - Mark 'assigned', the catch-variable, before catch-block.

                            true            // assigned
                        );
                    }
                    advance();
                }
                advance(")");
            }

            if (token_nxt.id !== "{") {

// test_cause:
// ["try{}catch(aa);", "stmt_try", "expected_a_b", ";", 15]
// ["try{}catch(aa);;", "stmt_try", "expected_a_b", ";", 15]

                return stop("expected_a_b", token_nxt, "{", artifact());
            }
            the_catch.block = block(ignored);
            if (the_catch.block.disrupt !== true) {
                the_disrupt = false;
            }

// Restore previous catch-scope after catch-block.

            scope_block = scope_block_pop();

// PR-404 - Relax warning about missing `catch` in `try...finally` statement.
//
//         } else {
//
// // test_cause:
// // ["try{}finally{break;}", "stmt_try", "expected_a_before_b", "finally", 6]
//
//             warn("expected_a_before_b", token_nxt, "catch", artifact());

        }
        if (token_nxt.id === "finally") {
            scope_function.finally += 1;
            advance("finally");

            if (token_nxt.id !== "{") {

// test_cause:
// ["try{}finally;", "stmt_try", "expected_a_b", ";", 13]

                return stop("expected_a_b", token_nxt, "{", artifact());
            }
            the_try.finally = block();
            the_disrupt = the_try.finally.disrupt;
            scope_function.finally -= 1;
        }
        the_try.disrupt = the_disrupt;
        scope_function.try -= 1;
        return the_try;
    }

    function stmt_var() {
        const for_init = token_now.for_init;
        const readonly = token_now.id === "const";
        const scope_declared = (
            token_now.id === "var"
            ? scope_function

// PR-504 - Change scope from scope_function to scope_block:
// - const-declaration
// - let-declaration

            : scope_block
        );
        const the_variable = token_now;
        let name;
        let the_operator;
        function advance_operator() {
            switch (the_operator.id) {
            case "=":
                the_variable.operator = the_operator;
                advance("=");
                break;
            case "in":
            case "of":
                if (for_init) {

// test_cause:
// ["for(let aa in 0){}", "advance_operator", "(live)", "", 0]
// ["for(let aa of 0){}", "advance_operator", "(live)", "", 0]
// ["for(let {aa} in 0){}", "advance_operator", "(live)", "", 0]
// ["for(let {aa} of 0){}", "advance_operator", "(live)", "", 0]

                    the_variable.operator = the_operator;
                    advance();
                    break;
                }

// test_cause:
// ["let aa in 0", "advance_operator", "(live)", "", 0]
// ["let aa of 0", "advance_operator", "(live)", "", 0]
// ["let {aa} in 0", "advance_operator", "(live)", "", 0]
// ["let {aa} of 0", "advance_operator", "(live)", "", 0]

                the_variable.operator = the_operator;
                advance("=");
                break;
            default:
                if (readonly) {
                    the_variable.operator = the_operator;
                    advance("=");
                }
            }
        }
        the_variable.name_list = [];    // 5. name_list for "let [aa] = ..."

// A program may use var or let, but not both.

        if (!readonly) {
            if (mode_var === undefined) {
                mode_var = the_variable.id;
            } else if (the_variable.id !== mode_var) {

// test_cause:
// ["let aa;var aa", "stmt_var", "expected_a_b", "var", 8]

                warn("expected_a_b", the_variable, mode_var, the_variable.id);
            }
        }

// We don't expect to see variables created in switch statements.

// PR-514 - Kept 2026-09-29, broader than ESLint no-case-declarations. This
// also warns a 'var', a braced 'case 0: {let aa}' and a 'let' nested in a
// block of the case, all of which ESLint allows.

        if (scope_function.switch > 0) {

// test_cause:
// ["switch(0){case 0:var aa}", "stmt_var", "var_switch", "var", 18]

            warn("var_switch", the_variable);
        }
        while (true) {
            if (token_nxt.id === "{" || token_nxt.id === "[") {
                if (the_variable.id === "var") {

// test_cause:
// ["var[aa]=0", "stmt_var", "unexpected_a", "var", 1]
// ["var{aa}=0", "stmt_var", "unexpected_a", "var", 1]

                    warn("unexpected_a", the_variable);
                }
                advance();

// PR-500 - Unify ES2015-destructure-logic. - let [aa] = ...;

                prefix_destructure(
                    scope_declared,     // scope_declared
                    "variable",         // role
                    readonly,           // readonly
                    the_variable.name_list,     // name_list
                    undefined           // the_function
                );
                the_operator = token_nxt;
                advance_operator();
                the_variable.expression = parse_expression(0);
            } else if (token_nxt.identifier) {
                name = token_nxt;
                advance();
                if (name.id === "ignore") {

// test_cause:
// ["
// let ignore;function aa(ignore) {}
// ", "stmt_var", "unexpected_a", "ignore", 5]

                    warn("unexpected_a", name);
                }
                the_operator = token_nxt;
                advance_operator();
                switch (the_operator.id) {
                case "=":
                case "in":
                case "of":
                    name.expression = parse_expression(0);
                    break;
                }
                name_declare(

// 3.var.1 - Mark 'declared', the variable, during variable-declaration.

                    scope_declared,     // scope_declared
                    "variable",         // role

// 3.var.4 - Mark 'readonly', the variable, if const.

                    readonly,           // readonly
                    the_variable.name_list,     // name_list
                    name,               // name

// 3.var.3 - Mark 'assigned', the variable, during variable-declaration.

                    Boolean(name.expression)    // assigned
                );
            } else {

// test_cause:
// ["let 0", "stmt_var", "expected_identifier_a", "0", 5]
// ["let 0;", "stmt_var", "expected_identifier_a", "0", 5]

                return stop("expected_identifier_a", token_nxt);
            }
            if (token_nxt.id !== ",") {
                break;
            }

// test_cause:
// ["let aa,bb", "stmt_var", "expected_a_b", ",", 7]

            warn("expected_a_b", token_nxt, ";", ",");
            advance(",");
        }
        if (!for_init || token_nxt.id === ";") {
            semicolon();
        }
        return the_variable;
    }

    function stmt_while() {
        const the_while = token_now;
        check_not_top_level(the_while);
        scope_function.loop += 1;
        the_while.expression = condition();
        the_while.block = block();
        if (the_while.block.disrupt === true) {

// test_cause:
// ["function aa(){ while(0){break}}", "stmt_while", "weird_loop", "while", 16]
// ["function aa(){while(0){break}}", "stmt_while", "weird_loop", "while", 15]

            warn("weird_loop", the_while);
        }
        scope_function.loop -= 1;
        return the_while;
    }

    function stmt_with() {

// test_cause:
// [" with", "stmt_with", "unexpected_a", "with", 2]
// ["with", "stmt_with", "unexpected_a", "with", 1]

        return stop("unexpected_a", token_now);
    }

    function survey(name) {
        let id = name.id;

// Tally the property name. If it is a string, only tally strings that conform
// to the identifier rules.

        switch (id) {
        case "(number)":

// PR-409 - jquery - Tolerate numeric object-key `{0: 200}` - warn, do not stop.
// Like a non-identifier string-key, it is not tallied for /*property*/.

// test_cause:
// ["String({0:0})", "survey", "unexpected_a", "0", 9]
// ["let{0:aa}=0", "survey", "unexpected_a", "0", 5]

            warn("unexpected_a", name);
            return name.value;
        case "(string)":
            id = name.value;
            if (!jslint_rgx_identifier.test(id)) {
                return id;
            }
            break;
        case "`":

// PR-xxx - A template property-name '{`aa`: bb} = cc' has no value yet, and
// <name_parse> stops after it.

            if (name.value?.length === 1) {
                id = name.value[0].value;
                if (!jslint_rgx_identifier.test(id)) {
                    return id;
                }
            }
            break;
        default:
            if (!name.identifier) {

// test_cause:
// ["String({+:0})", "survey", "expected_identifier_a", "+", 9]
// ["let{+:aa}=0", "survey", "expected_identifier_a", "+", 5]
// ["let{,aa}=0", "survey", "expected_identifier_a", ",", 5]

                return stop("expected_identifier_a", name);
            }
        }

// If we have seen this name before, increment its count.

        if (typeof property_dict[id] === "number") {
            property_dict[id] += 1;
            return id;
        }

// If this is the first time seeing this property name, and if there is a
// tenure list, then it must be on the list. Otherwise, it must conform to
// the rules for good property names.

        if (state.mode_property) {
            if (tenure[id] !== true) {

// test_cause:
// ["/*property aa*/\naa.bb", "survey", "unregistered_property_a", "bb", 4]

                warn("unregistered_property_a", name);
            }
        } else if (
            !option_dict.nomen &&
            name.identifier &&
            jslint_rgx_weird_property.test(id)
        ) {

// test_cause:
// ["aa.$", "survey", "weird_property_a", "$", 4]
// ["aa._", "survey", "weird_property_a", "_", 4]
// ["aa._aa", "survey", "weird_property_a", "_aa", 4]
// ["aa.aaSync", "survey", "weird_property_a", "aaSync", 4]
// ["aa.aa_", "survey", "weird_property_a", "aa_", 4]

            warn("weird_property_a", name);
        }
        property_dict[id] = 1;
        return id;
    }

// These functions are used to specify the grammar of our language:

    function symbol(id, bp) {

// Create a symbol if it does not already exist in the language's syntax.

        let the_symbol = syntax_dict[id];
        if (the_symbol === undefined) {
            the_symbol = empty();
            the_symbol.id = id;
            the_symbol.lbp = bp || 0;
            syntax_dict[id] = the_symbol;
        }
        return the_symbol;
    }

    function ternary(id1, id2) {

// Create a ternary operator.

        const the_symbol = symbol(id1, 30);
        the_symbol.led_infix = function parse_ternary_led(left) {
            const the_token = token_now;
            let second;

// PR-514 - Bugfix - Both branches are an AssignmentExpression in the spec, so
// parse the second like the third. 'aa ? bb = 0 : cc' used to stop at '='.

            second = parse_expression(10);
            advance(id2);
            token_now.arity = "ternary";
            the_token.arity = "ternary";
            the_token.expression = [left, second, parse_expression(10)];
            if (token_nxt.id !== ")") {

// test_cause:
// ["0?0:0", "parse_ternary_led", "use_open", "?", 2]
// ["aa=0?aa=0:0", "parse_ternary_led", "use_open", "?", 5]

                warn("use_open", the_token);
            }
            return the_token;
        };
        return the_symbol;
    }

// Now we parse JavaScript.
// Begin defining the language.

    assignment("%=");
    assignment("&&=");
    assignment("&=");
    assignment("**=");
    assignment("*=");
    assignment("+=");
    assignment("-=");
    assignment("/=");
    assignment("<<=");
    assignment("=");
    assignment(">>=");
    assignment(">>>=");
    assignment("??=");
    assignment("^=");
    assignment("|=");
    assignment("||=");
    constant("(number)", "number");
    constant("(regexp)", "regexp");
    constant("(string)", "string");
    constant("Function", "function", constant_Function);
    constant("Infinity", "number", Infinity);
    constant("NaN", "number", NaN);
    constant("arguments", "object", constant_arguments);
    constant("eval", "function", constant_eval);
    constant("false", "boolean", false);
    constant("ignore", "undefined", constant_ignore);
    constant("isFinite", "function", constant_isInfinite);
    constant("isNaN", "function", constant_isNaN);
    constant("null", "null", null);
    constant("super", "object", constant_super);
    constant("this", "object", constant_this);
    constant("true", "boolean", true);
    constant("undefined", "undefined");
    infix(100, "!=");
    infix(100, "!==");
    infix(100, "==");
    infix(100, "===");
    infix(110, "<");
    infix(110, "<=");
    infix(110, ">");
    infix(110, ">=");
    infix(110, "in");
    infix(110, "instanceof");

// PR-504 - Add ES2015-feature for..of.

    infix(110, "of");
    infix(120, "<<");
    infix(120, ">>");
    infix(120, ">>>");
    infix(130, "+");
    infix(130, "-");
    infix(140, "%");
    infix(140, "*");
    infix(140, "/");
    infix(160, "(", infix_lparen);
    infix(160, "`", infix_grave);
    infix(170, ".", infix_dot);
    infix(170, "=>", infix_fart_unwrapped);
    infix(170, "?.", infix_dot);
    infix(170, "[", infix_lbracket);
    infix(35, "??");
    infix(40, "||");
    infix(50, "&&");
    infix(70, "|");
    infix(80, "^");
    infix(90, "&");
    infixr(150, "**");
    postassign("++");
    postassign("--");
    preassign("++");
    preassign("--");
    prefix("!!");
    prefix("!");
    prefix("(", prefix_lparen);
    prefix("+");
    prefix("-");
    prefix("/=", prefix_assign_divide);
    prefix("=>", prefix_fart);
    prefix("[", prefix_lbracket);
    prefix("`", prefix_tick);
    prefix("async", prefix_async);
    prefix("await", prefix_await);
    prefix("function", prefix_function);
    prefix("new", prefix_new);
    prefix("typeof");
    prefix("void", prefix_void);
    prefix("{", prefix_lbrace);
    prefix("~");
    stmt(";", stmt_semicolon);
    stmt("async", prefix_async);
    stmt("await", prefix_await);
    stmt("break", stmt_break);
    stmt("const", stmt_var);
    stmt("continue", stmt_continue);
    stmt("debugger", stmt_debugger);
    stmt("delete", stmt_delete);
    stmt("do", stmt_do);
    stmt("export", stmt_export);
    stmt("for", stmt_for);
    stmt("function", prefix_function);
    stmt("if", stmt_if);
    stmt("import", stmt_import);
    stmt("let", stmt_var);
    stmt("return", stmt_return);
    stmt("switch", stmt_switch);
    stmt("throw", stmt_throw);
    stmt("try", stmt_try);
    stmt("var", stmt_var);
    stmt("while", stmt_while);
    stmt("with", stmt_with);
    stmt("{", stmt_lbrace);
    symbol(")");
    symbol("*/");
    symbol(",");
    symbol(":");
    symbol(";");
    symbol("]");
    symbol("case");
    symbol("catch");
    symbol("class");
    symbol("default");
    symbol("else");
    symbol("enum");
    symbol("finally");
    symbol("implements");
    symbol("interface");
    symbol("package");
    symbol("private");
    symbol("protected");
    symbol("public");
    symbol("static");
    symbol("void");
    symbol("yield");
    symbol("}");
    ternary("?", ":");

// Init block_stack, function_stack.

    block_stack.length = 0;
    function_stack.length = 0;
    scope_block = scope_block_push(token_global, true);
    scope_function = scope_function_push(token_global, false);

// Init token_nxt.

    advance();

// Parsing of JSON is simple:

    if (state.mode_json) {
        state.token_tree = parse_json();
        advance("(end)");
        return;
    }

// Because browsers encourage combining of script files, the first token might
// be a semicolon to defend against a missing semicolon in the preceding file.

    if (option_dict.browser) {
        if (token_nxt.id === ";") {
            advance(";");
        }

// If we are not in a browser, then the file form of strict pragma may be used.

    } else if (token_nxt.value === "use strict") {
        advance("(string)");
        semicolon();
    }
    state.token_tree = parse_statement_block();
    advance("(end)");

// Check top-level functions are ordered.

// PR-514 - Bugfix - Also check an exported function-declaration, which is
// hoisted too, though <stmt_export> resets its arity to 'unary'.

// test_cause:
// ["
// export async function bb(){}export async function aa(){}
// ", "check_ordered", "expected_a_b_before_c_d", "aa", 51]
// ["
// export function bb(){}export default function aa(){}
// ", "check_ordered", "expected_a_b_before_c_d", "aa", 47]
// ["
// export function bb(){}export function aa(){}
// ", "check_ordered", "expected_a_b_before_c_d", "aa", 39]

    check_ordered(
        "function",
        function_list.map(function (the_function) {
            const {
                arity,
                level,
                name
            } = the_function;
            return (
                (
                    arity === "statement" ||
                    Object.values(export_dict).includes(the_function)
                ) &&
                level === 1 &&
                name
            );
        }).filter(function (name) {
            return option_dict.beta && name && name.id;
        })
    );

// Cleanup block_stack, function_stack.

    jslint_assert(
        block_stack.length === 1,
        `block_stack.length=${block_stack.length}.`
    );
    jslint_assert(
        function_stack.length === 1,
        `function_stack.length=${function_stack.length}.`
    );
    block_stack.length = 0;
    function_stack.length = 0;
}

function jslint_phase4_walk(state) {

// PHASE 4. Walk <token_tree>, traversing all nodes of the tree. It is a
//          recursive traversal. Each node may be processed on the way down
//          (preaction) and on the way up (postaction).

    const {
        artifact,
        block_stack,
        function_stack,
        global_dict,
        is_equal,
        is_weird,
        option_dict,
        scope_block_pop,
        scope_block_push,
        scope_function_pop,
        scope_function_push,
        scope_report_push,
        syntax_dict,
        token_global,
        warn
    } = state;
    let postaction;
    let postamble;
    let posts = empty();
    let preaction;
    let preamble;
    let pres = empty();

// The relational operators.

    let relationop = object_assign_from_list(empty(), [
        "!=", "!==", "<", "<=", "==", "===", ">", ">="
    ], true);
    let scope_block;            // The current block-scope.
    let scope_function;         // The current function-scope.

// Ambulation of the parse tree.

    function action(when) {

// Produce a function that will register task functions that will be called as
// the tree is traversed.

        return function (arity, id, task) {
            let a_set = when[arity];
            let i_set;

// If this arity has no registrations yet, then create a set object to hold
// them.

            if (a_set === undefined) {
                a_set = empty();
                when[arity] = a_set;
            }

// If this id has no registrations yet, then create a set array to hold them.

            i_set = a_set[id];
            if (i_set === undefined) {
                i_set = [];
                a_set[id] = i_set;
            }

// Register the task with the arity and the id.

            i_set.push(task);
        };
    }

    function amble(when) {

// Produce a function that will act on the tasks registered by an action
// function while walking the tree.

        return function (the_token) {

// Given a task set that was built by an action function, run all
// relevant tasks on the token.

            let a_set = when[the_token.arity];
            let i_set;

// If there are tasks associated with the token's arity...

            if (a_set !== undefined) {

// If there are tasks associated with the token's id...

                i_set = a_set[the_token.id];
                if (i_set !== undefined) {
                    i_set.forEach(function (task) {
                        task(the_token);
                    });
                }

// If there are tasks for all ids.

                i_set = a_set["(all)"];
                if (i_set !== undefined) {
                    i_set.forEach(function (task) {
                        task(the_token);
                    });
                }
            }
        };
    }

    function check_assignable(name, the_variable) {

// PR-514 - This function will warn bad_assignment_a when <name> has a readonly
// binding, such as a const, an import, a catch variable or a function name,
// and return false for that or for no binding.

        if (!the_variable) {

// PR-514 - An undeclared <name> returns false with no warning, since
// <name_lookup> already warned undeclared_a on this token, and <warn> keeps
// only the first warning of a token.

// test_cause:
// ["aa+=0", "check_assignable", "(live)", "", 0]
// ["aa=0", "check_assignable", "(live)", "", 0]

            return false;
        }
        if (the_variable.readonly) {

// test_cause:
// ["const aa=0;({aa}=0)", "check_assignable", "bad_assignment_a", "aa", 14]
// ["const aa=0;++aa", "check_assignable", "bad_assignment_a", "aa", 14]
// ["const aa=0;aa++", "check_assignable", "bad_assignment_a", "aa", 12]
// ["const aa=0;aa+=0", "check_assignable", "bad_assignment_a", "aa", 12]
// ["const aa=0;aa=0", "check_assignable", "bad_assignment_a", "aa", 12]
// ["const[[aa]]=0;aa=0", "check_assignable", "bad_assignment_a", "aa", 15]
// ["
// function aa(){}
// aa=0
// ", "check_assignable", "bad_assignment_a", "aa", 1]
// ["try{}catch({aa}){aa=0}", "check_assignable", "bad_assignment_a", "aa", 18]

            warn("bad_assignment_a", name);
            return false;
        }
        return true;
    }

    function name_lookup(thing) {

// This function will look up <thing>.id from the current scope outward, and
// return its variable, parameter, label or global, or undefined if undeclared.

        const id = thing.id;
        const ii_function = block_stack.indexOf(scope_function);
        let the_label;
        let the_variable;

// PR-510 - deadcode-confirmed - Both callers pass a token already known to be
// a variable. <pre_v_var> is registered as a preaction on arity "variable",
// and <post_a_assignment> walks an assignment token's <name_list>, which only
// <name_declare> calls with role "variable" fill. That role sets <arity>.
//
// deadcode-revive - <name_declare> pushes into the list it is given before
// it checks the role, so a list built under another role holds names with no
// <arity>. <the_function>.name_list collects "parameter" names that way. Pass
// one here and the lookup below resolves the wrong name, with no error.
//
// if (thing.arity !== "variable") {
//     return;
// }

        jslint_assert(
            !(thing.arity !== "variable"),
            `Expected !(thing.arity !== "variable").`
        );

// Look up the variable, from current-scope, moving up the scope-chain.

        block_stack.some(function (scope_block, ii) {
            the_variable = scope_block.context[id];

// PR-514 - Bugfix - Skip a label, so a same-named variable, function or global
// in an outer scope is still found.

            if (the_variable?.role === "label") {

// test_cause:
// ["aa:while(0){aa}", "name_lookup", "(live)", "", 0]
// ["function aa(){aa:while(aa){break aa;}}", "name_lookup", "(live)", "", 0]

                the_label = the_variable;
                the_variable = undefined;
            }
            if (the_variable && ii > ii_function) {

// PR-516 - Bugfix - Mark closure only if found outside the current function,
// not merely outside the current scope_block, and record it for the report.

                the_variable.closure = true;
                scope_report_push(scope_function, the_variable);
            }
            return the_variable;
        });
        if (!the_variable && global_dict[id] === undefined) {
            if (the_label) {

// test_cause:
// ["aa:while(0){aa}", "name_lookup", "label_a", "aa", 13]

                warn("label_a", thing);
                return the_label;
            }

// test_cause:
// ["()=>async", "name_lookup", "undeclared_a", "async", 5]
// ["()=>import(aa)", "name_lookup", "undeclared_a", "aa", 12]
// ["(function aa(){})aa", "name_lookup", "undeclared_a", "aa", 18]
// [";({aa:{bb}[0]}=0)", "name_lookup", "undeclared_a", "bb", 8]
// [";[[aa].bb]=0", "name_lookup", "undeclared_a", "aa", 4]
// [";[[aa][0]]=0", "name_lookup", "undeclared_a", "aa", 4]
// [";[aa()]=0", "name_lookup", "undeclared_a", "aa", 3]
// [";[aa?0:0]=0", "name_lookup", "undeclared_a", "aa", 3]
// [";[async]=0", "name_lookup", "undeclared_a", "async", 3]
// ["aa", "name_lookup", "undeclared_a", "aa", 1]
// ["async.aa()", "name_lookup", "undeclared_a", "async", 1]
// ["class aa{}", "name_lookup", "undeclared_a", "aa", 7]
// ["for([,aa]of 0){}", "name_lookup", "undeclared_a", "aa", 7]
// ["for([aa]()of 0){}", "name_lookup", "undeclared_a", "aa", 6]
// ["for([aa]?.bb of 0){}", "name_lookup", "undeclared_a", "aa", 6]
// ["for([aa][0]of 0){}", "name_lookup", "undeclared_a", "aa", 6]
// ["for([aa]``of 0){}", "name_lookup", "undeclared_a", "aa", 6]
// ["for({aa=0}of 0){}", "name_lookup", "undeclared_a", "aa", 6]
// ["for({aa}()of 0){}", "name_lookup", "undeclared_a", "aa", 6]
// ["for({aa}=0;;){}", "name_lookup", "undeclared_a", "aa", 6]
// ["for({aa}?.bb of 0){}", "name_lookup", "undeclared_a", "aa", 6]
// ["for({aa}``of 0){}", "name_lookup", "undeclared_a", "aa", 6]
// ["
// function aa(){function bb(){}}
// bb
// ", "name_lookup", "undeclared_a", "bb", 1]
// ["
// function aa(){var bb}
// bb
// ", "name_lookup", "undeclared_a", "bb", 1]
// ["if(0){const aa=0}aa", "name_lookup", "undeclared_a", "aa", 18]
// ["if(0){function aa(){}}aa", "name_lookup", "undeclared_a", "aa", 23]
// ["if(0){let aa}aa", "name_lookup", "undeclared_a", "aa", 14]
// ["try{}catch(aa){}aa", "name_lookup", "undeclared_a", "aa", 17]
// ["try{}catch({aa}){}aa", "name_lookup", "undeclared_a", "aa", 19]
// ["try{}finally{aa}", "name_lookup", "undeclared_a", "aa", 14]

            warn("undeclared_a", thing);
            return;
        }

// If it isn't in any of those either, perhaps it is a predefined global.
// If so, add it to the global context.

        if (!the_variable) {
            the_variable = {

// 3.glo.2 - Mark 'alive', the global-variable, immediately.

                alive: true,

// 3.glo.3 - Mark 'assigned', the global-variable, immediately.

                assigned: true,
                id,

// 3.glo.4 - Mark 'readonly', the global-variable, immediately.

                readonly: true,
                role: "variable",
                scope_declared: token_global
            };

// 3.glo.1 - Mark 'declared', the global-variable, immediately.

            token_global.context[id] = the_variable;
            scope_report_push(scope_function, the_variable);
        }
        if (!the_variable.alive) {

// PR-514 - Deviation kept 2026-09-29. A function reading a 'let' declared
// below it warns, though valid when called later. This matches ESLint
// no-use-before-define.

// test_cause:
// ["(aa=aa)=>0", "name_lookup", "temporal_dead_zone_a", "aa", 5]
// ["
// (function aa(){aa();var aa})
// ", "name_lookup", "temporal_dead_zone_a", "aa", 16]
// ["for(const [aa] of aa){}", "name_lookup", "temporal_dead_zone_a", "aa", 19]
// ["let [aa]=aa", "name_lookup", "temporal_dead_zone_a", "aa", 10]
// ["let aa=()=>aa", "name_lookup", "temporal_dead_zone_a", "aa", 12]
// ["let aa=aa", "name_lookup", "temporal_dead_zone_a", "aa", 8]
// ["let aa=bb;let bb", "name_lookup", "temporal_dead_zone_a", "bb", 8]

            warn("temporal_dead_zone_a", thing);
        }
        return the_variable;
    }

    function post_a_assignment(thing) {

// Assignment using = sets the assigned property of a variable, and so do '??='
// and '||=' below. A = token keeps that variable, or the variables of a
// destructuring, in its name_list property.

        const lvalue = thing.expression[0];
        let right;
        if (thing.id !== "=") {
            if (
                lvalue.arity === "variable" &&
                check_assignable(lvalue, lvalue.variable) &&
                (thing.id === "??=" || thing.id === "||=")
            ) {

// PR-514 - Bugfix - '??=' and '||=' assign an unassigned variable, since its
// 'undefined' is nullish and falsy, so it counts as assigned. '&&=' does not
// assign it, and still warns unassigned_var_a.

// test_cause:
// ["let aa;aa??=0", "post_a_assignment", "(live)", "", 0]
// ["let aa;aa||=0", "post_a_assignment", "(live)", "", 0]

                lvalue.variable.assigned = true;
            }
            right = syntax_dict[thing.expression[1].id];
            if (
                right &&
                (
                    right.id === "function" ||
                    right.id === "=>" ||
                    (
                        right.constant &&
                        right.id !== "(number)" &&
                        (right.id !== "(string)" || thing.id !== "+=")
                    )
                )
            ) {

// test_cause:
// ["aa-=undefined", "post_a_assignment", "unexpected_a", "undefined", 5]

                warn("unexpected_a", thing.expression[1]);
            }
            return;
        }
        if (thing.name_list) {
            for (const name of thing.name_list) {
                const the_variable = name_lookup(name);
                if (check_assignable(name, the_variable)) {

// 3.var.3 - Mark 'assigned', the variable, after assignment.

                    the_variable.assigned = true;
                }
            }
            return;
        }
        if (lvalue.id === "." && thing.expression[1].id === "undefined") {

// test_cause:
// ["
// let aa; aa.aa=undefined;
// ", "post_a_assignment", "expected_a_b", "undefined", 9]
// ["
// let aa;aa.aa=undefined;
// ", "post_a_assignment", "expected_a_b", "undefined", 8]

            warn("expected_a_b", lvalue.expression, "delete", "undefined");
            return;
        }
    }

    function post_a_pluseq(thing) {
        const right = thing.expression[1];
        if (right.constant) {
            if (
                right.value === "" ||
                (right.id === "(number)" && right.value === "0") ||
                right.id === "(boolean)" ||
                right.id === "null" ||
                right.id === "undefined" ||
                Number.isNaN(right.value)
            ) {

// test_cause:
// ["let aa=0;aa+=0;", "post_a_pluseq", "unexpected_a", "0", 14]

                warn("unexpected_a", right);
            }
        }
    }

    function post_b_and(thing) {
        if (
            is_weird(thing.expression[0]) ||
            is_equal(thing.expression[0], thing.expression[1]) ||
            thing.expression[0].constant === true ||
            thing.expression[1].constant === true
        ) {

// test_cause:
// ["aa=(()=>0)&&(()=>0)", "post_b_and", "weird_condition_a", "&&", 11]
// ["aa=(``?``:``)&&(``?``:``)", "post_b_and", "weird_condition_a", "&&", 14]
// ["aa=/./&&/./", "post_b_and", "weird_condition_a", "&&", 7]
// ["aa=0&&0", "post_b_and", "weird_condition_a", "&&", 5]
// ["aa=[]&&[]", "post_b_and", "weird_condition_a", "&&", 6]
// ["aa=`${0}`&&`${0}`", "post_b_and", "weird_condition_a", "&&", 10]
// ["aa=bb``&&bb``", "post_b_and", "weird_condition_a", "&&", 8]
// ["
// aa=function aa(){}&&function aa(){}
// ", "post_b_and", "weird_condition_a", "&&", 19]
// ["aa={}&&{}", "post_b_and", "weird_condition_a", "&&", 6]

            warn("weird_condition_a", thing);
        }
    }

    function post_b_binary(thing) {
        let right;
        if (relationop[thing.id]) {
            if (
                is_weird(thing.expression[0]) ||
                is_weird(thing.expression[1]) ||
                is_equal(thing.expression[0], thing.expression[1]) ||
                (
                    thing.expression[0].constant === true &&
                    thing.expression[1].constant === true
                )
            ) {

// test_cause:
// ["if(0===0){0}", "post_b_binary", "weird_relation_a", "===", 5]

                warn("weird_relation_a", thing);
            }
        }
        switch (thing.id) {
        case "(":
        case "=>":

// Tagged-megastring is infix at same binding-power as "(" and is a call,
// not binary-operator.

        case "`":
            break;
        case "+":
            if (!option_dict.convert) {
                if (thing.expression[0].value === "") {

// test_cause:
// ["let aa=\"\"+0;", "post_b_binary", "expected_a_b", "\"\" +", 10]

                    warn("expected_a_b", thing, "String(...)", "\"\" +");
                } else if (thing.expression[1].value === "") {

// test_cause:
// ["let aa=0+\"\";", "post_b_binary", "expected_a_b", "+ \"\"", 9]

                    warn("expected_a_b", thing, "String(...)", "+ \"\"");
                }
            }
            break;
        case ".":
        case "?.":
            if (thing.expression.id === "RegExp") {

// PR-499 - Relax warning for ES2025-feature RegExp.escape().

                if (!thing.name || thing.name.id !== "escape") {

// test_cause:
// ["aa=RegExp.aa", "post_b_binary", "weird_expression_a", ".", 10]

                    warn("weird_expression_a", thing);
                }
            }
            break;
        case "[":
            if (thing.expression[0].id === "window") {

// test_cause:
// ["aa=window[0]", "post_b_binary", "weird_expression_a", "window[...]", 10]

                warn("weird_expression_a", thing, "window[...]");
            }
            if (thing.expression[0].id === "self") {

// test_cause:
// ["aa=self[0]", "post_b_binary", "weird_expression_a", "self[...]", 8]

                warn("weird_expression_a", thing, "self[...]");
            }
            break;
        default:
            right = thing.expression[1];
            if (
                (thing.id === "+" || thing.id === "-") &&
                right.id === thing.id &&
                right.arity === "unary" &&
                !right.wrapped
            ) {

// test_cause:
// ["0- -0", "post_b_binary", "wrap_subexpression_a_b", "-", 4]

                warn("wrap_subexpression_a_b", right, right.id, thing.id);
            }

            if (
                thing.id === "**" &&
                thing.expression[0].arity === "unary" &&
                !thing.expression[0].wrapped &&

// PR-517 - deadcode-confirmed - A 'void' here never showed its warning, since
// <prefix_void> has already warned on the same token, and <warn> drops a
// second warning on one token.
//
// deadcode-revive - Let a token carry more than one warning, and list "void".

                [
                    "!", "!!", "+", "-", "await", "typeof", "~"
                ].includes(thing.expression[0].id)
            ) {

// PR-514 - Bugfix - A unary operator before '**' is a SyntaxError, since the
// spec's ExponentiationExpression takes an UpdateExpression on its left. So
// '-aa ** 2' needs parens, while '[aa] ** 2' and '++aa ** 2' do not.

// test_cause:
// ["
// /*jslint bitwise*/
// let aa;aa=~aa**aa;
// ", "post_b_binary", "wrap_subexpression_a_b", "**", 11]
// ["
// /*jslint convert*/
// let aa;aa=!!aa**aa;
// ", "post_b_binary", "wrap_subexpression_a_b", "**", 11]
// ["
// /*jslint convert*/
// let aa;aa=+aa**aa;
// ", "post_b_binary", "wrap_subexpression_a_b", "**", 11]
// ["aa=-0**0", "post_b_binary", "wrap_subexpression_a_b", "**", 4]
// ["
// async function aa(){return await aa**0;}
// ", "post_b_binary", "wrap_subexpression_a_b", "**", 28]
// ["let aa;aa=!aa**aa;", "post_b_binary", "wrap_subexpression_a_b", "**", 11]

                warn(
                    "wrap_subexpression_a_b",
                    thing.expression[0],
                    thing.expression[0].id,
                    "**"
                );
            }

            if (thing.id === "??") {

// PR-514 - Bugfix - An unwrapped '&&' or '||' operand of '??' is a SyntaxError,
// since the spec's CoalesceExpression takes a BitwiseORExpression on each side.
// '??' binds loosest of the three, so only a '??' node can hold one.

                thing.expression.forEach(function (thang) {
                    if (
                        (thang.id === "&&" || thang.id === "||") &&
                        !thang.wrapped
                    ) {

// test_cause:
// ["aa&&bb??cc", "post_b_binary", "wrap_subexpression_a_b", "??", 3]
// ["aa??bb||cc", "post_b_binary", "wrap_subexpression_a_b", "??", 7]

                        warn("wrap_subexpression_a_b", thang, thang.id, "??");
                    }
                });
            }
            if (
                thing.expression[0].constant === true &&
                right.constant === true
            ) {
                thing.constant = true;
            }
        }
    }

    function post_b_lbracket(thing) {
        if (thing.expression[0].id === "RegExp") {

// test_cause:
// ["aa=RegExp[0]", "post_b_lbracket", "weird_expression_a", "[", 10]

            warn("weird_expression_a", thing);
        }
        if (is_weird(thing.expression[1])) {

// test_cause:
// ["aa[[0]]", "post_b_lbracket", "weird_expression_a", "[", 4]

            warn("weird_expression_a", thing.expression[1]);
        }
    }

    function post_b_lparen(thing) {
        let arg;
        let array;
        let cack;
        let left = thing.expression[0];
        let new_date;
        let paren;
        let the_new;
        if (left.id === "new") {
            the_new = left;
            left = left.expression;
        }
        if (left.id === "function") {
            if (!thing.wrapped) {

// test_cause:
// ["aa=function(){}()", "post_b_lparen", "wrap_immediate", "(", 16]

                warn("wrap_immediate", thing);
            }
        } else if (left.identifier) {
            if (the_new !== undefined) {

// PR-517 - deadcode-confirmed - A branch for 'new Function' never showed its
// warning. Without option eval, <constant_Function> has already warned on the
// same 'Function' token, and <warn> drops a second warning on one token.
//
// deadcode-revive - Let a token carry more than one warning.
//
// } else if (left.id === "Function") {
//     if (!option_dict.eval) {
//         warn("unexpected_a", left, "new Function");
//     }

                if (
                    left.id[0] > "Z" ||
                    left.id === "BigInt" ||
                    left.id === "Boolean" ||
                    left.id === "Number" ||
                    left.id === "String" ||
                    left.id === "Symbol"
                ) {

// test_cause:
// ["new BigInt()", "post_b_lparen", "unexpected_a", "new", 1]
// ["new Boolean()", "post_b_lparen", "unexpected_a", "new", 1]
// ["new Number()", "post_b_lparen", "unexpected_a", "new", 1]
// ["new String()", "post_b_lparen", "unexpected_a", "new", 1]
// ["new Symbol()", "post_b_lparen", "unexpected_a", "new", 1]
// ["new aa()", "post_b_lparen", "unexpected_a", "new", 1]

                    warn("unexpected_a", the_new);
                } else if (left.id === "Array") {
                    arg = thing.expression;
                    if (arg.length !== 2 || arg[1].id === "(string)") {

// test_cause:
// ["new Array()", "post_b_lparen", "expected_a_b", "new Array", 5]
// ["new Array(0,\"bb\")", "post_b_lparen", "expected_a_b", "new Array", 5]

                        warn("expected_a_b", left, "[]", "new Array");
                    }
                } else if (left.id === "Object") {

// test_cause:
// ["new Object()", "post_b_lparen", "expected_a_b", "new Object", 5]

                    warn(
                        "expected_a_b",
                        left,
                        "Object.create(null)",
                        "new Object"
                    );
                }
            } else {
                if (
                    left.id[0] >= "A" &&
                    left.id[0] <= "Z" &&
                    left.id !== "BigInt" &&
                    left.id !== "Boolean" &&
                    left.id !== "Number" &&
                    left.id !== "String" &&
                    left.id !== "Symbol"
                ) {

// test_cause:
// ["let Aa;let bb=Aa();", "post_b_lparen", "expected_a_before_b", "Aa", 15]

                    warn("expected_a_before_b", left, "new", artifact(left));
                }
            }
        } else if (left.id === ".") {
            cack = the_new !== undefined;
            if (left.expression.id === "Date" && left.name.id === "UTC") {

// test_cause:
// ["new Date.UTC()", "post_b_lparen", "(live)", "", 0]

                cack = !cack;
            }
            if (jslint_rgx_cap.test(left.name.id) !== cack) {
                if (the_new !== undefined) {

// test_cause:
// ["new Date.UTC()", "post_b_lparen", "unexpected_a", "new", 1]

                    warn("unexpected_a", the_new);
                } else {

// test_cause:
// ["let Aa;let bb=Aa.Aa();", "post_b_lparen", "expected_a_before_b", "Aa", 15]

                    warn(
                        "expected_a_before_b",
                        left.expression,
                        "new",
                        left.name.id
                    );
                }
            }
            if (left.name.id === "getTime") {
                paren = left.expression;
                if (paren.id === "(") {
                    array = paren.expression;
                    if (array.length === 1) {
                        new_date = array[0];
                        if (
                            new_date.id === "new" &&
                            new_date.expression.id === "Date"
                        ) {

// test_cause:
// ["
// new Date().getTime()
// ", "post_b_lparen", "expected_a_b", "new Date().getTime()", 1]

                            warn(
                                "expected_a_b",
                                new_date,
                                "Date.now()",
                                "new Date().getTime()"
                            );
                        }
                    }
                }
            }
        }
    }

    function post_b_or(thing) {
        if (
            is_weird(thing.expression[0]) ||
            is_equal(thing.expression[0], thing.expression[1]) ||
            thing.expression[0].constant === true
        ) {

// test_cause:
// ["aa=0||0", "post_b_or", "weird_condition_a", "||", 5]

            warn("weird_condition_a", thing);
        }
    }

    function post_p_update(thing) {
        if (thing.expression.arity === "variable") {
            check_assignable(thing.expression, thing.expression.variable);
        }
    }

    function post_s_export_toplevel(the_thing) {

// Some features must be at the most outermost level.

        if (scope_block !== token_global) {

// test_cause:
// ["
// if(0){import aa from "aa";}
// ", "post_s_export_toplevel", "misplaced_a", "import", 7]

            warn("misplaced_a", the_thing);
        }
    }

    function post_s_for(thing) {
        if (thing.for_semicolon) {

// Recurse walk_statement.

            walk_statement(thing.for_semicolon[2]);
        }
        scope_block = scope_block_pop();
    }

    function post_s_function(thing) {
        delete scope_function.async;
        delete scope_function.finally;
        delete scope_function.loop;
        delete scope_function.switch;
        delete scope_function.try;
        if (thing.wrapped && thing.id === "function") {

// test_cause:
// ["aa=(function(){})", "post_s_function", "unexpected_parens", "function", 5]

            warn("unexpected_parens", thing);
        }
        scope_block = scope_block_pop();
        scope_block = scope_block_pop();
        scope_function = scope_function_pop();
    }

    function post_s_import(the_thing) {

// 1.imp.2 - Mark 'alive', the import-name, after import-statement.

        post_s_var(the_thing);
        post_s_export_toplevel(the_thing);
    }

    function post_s_try(thing) {
        if (thing.catch !== undefined) {

// PR-504 - Add hidden scope_block for:
// - catch-variable

            scope_block = scope_block_push(thing.catch, false);

// 3.cat.2 - Mark 'alive', the catch-variable, before catch-block.

            post_s_var(thing.catch);

// Recurse walk_statement.

            walk_statement(thing.catch.block);

// Restore previous catch-scope after catch-block.

            scope_block = scope_block_pop();
        }

// PR-514 - Bugfix - Walk the finally-block after the catch-block, as parsed.
// Else a 'var' from the catch-block warned temporal_dead_zone_a in it.

// Recurse walk_statement.

        walk_statement(thing.finally);
    }

    function post_s_var(thing) {
        thing.name_list.forEach(function (name) {
            if (name.expression) {

// test_cause:
// ["function aa([aa=aa]){}", "name_lookup", "temporal_dead_zone_a", "aa", 17]
// ["function aa({aa=aa}){}", "name_lookup", "temporal_dead_zone_a", "aa", 17]
// ["let aa=0", "post_s_var", "(live)", "", 0]
// ["let[aa=bb]=0;let bb", "name_lookup", "temporal_dead_zone_a", "bb", 8]
// ["let{aa=bb}=0;let bb", "name_lookup", "temporal_dead_zone_a", "bb", 8]

                walk_expression(name.expression);
            }

// PR-502 - Fix long-running regression where 'let x = x;'
// doesn't warn about temporal-dead-zone.

// 3.var.2 - Mark 'alive', the variable, after variable-declaration.

            name.alive = true;
        });
    }

    function post_t_ternary(thing) {
        if (
            is_weird(thing.expression[0]) ||
            thing.expression[0].constant === true ||
            is_equal(thing.expression[1], thing.expression[2])
        ) {

// test_cause:
// ["let aa=(aa?`${0}`:`${0}`)", "post_t_ternary", "unexpected_a", "?", 11]
// ["let aa=(aa?`0`:`0`)", "post_t_ternary", "unexpected_a", "?", 11]

            warn("unexpected_a", thing);
        } else if (is_equal(thing.expression[0], thing.expression[1])) {

// test_cause:
// ["let aa;let bb=(aa?aa:0);", "post_t_ternary", "expected_a_b", "?", 18]

            warn("expected_a_b", thing, "||", "?");
        } else if (is_equal(thing.expression[0], thing.expression[2])) {

// test_cause:
// ["let aa;let bb=(aa?0:aa);", "post_t_ternary", "expected_a_b", "?", 18]

            warn("expected_a_b", thing, "&&", "?");
        } else if (
            thing.expression[1].id === "true" &&
            thing.expression[2].id === "false"
        ) {

// test_cause:
// ["let aa;let bb=(aa?true:false);", "post_t_ternary", "expected_a_b", "?", 18]

            warn("expected_a_b", thing, "Boolean(...)", "?");
        } else if (
            thing.expression[1].id === "false" &&
            thing.expression[2].id === "true"
        ) {

// test_cause:
// ["let aa;let bb=(aa?false:true);", "post_t_ternary", "expected_a_b", "?", 18]

            warn("expected_a_b", thing, "!", "?");
        } else if (
            thing.expression[0].wrapped !== true &&
            (
                thing.expression[0].id === "||" ||
                thing.expression[0].id === "&&"
            )
        ) {

// test_cause:
// ["(aa&&!aa?0:1)", "post_t_ternary", "wrap_subexpression_a_b", "?", 4]

            warn(
                "wrap_subexpression_a_b",
                thing.expression[0],
                thing.expression[0].id,
                "?"
            );
        }
    }

    function post_u_plus(thing) {
        const right = thing.expression;
        if (!option_dict.convert) {

// test_cause:
// ["aa=+0", "post_u_plus", "expected_a_b", "+", 4]

            warn("expected_a_b", thing, "Number(...)", "+");
        }
        if (right.id === "(" && right.expression[0].id === "new") {

// test_cause:
// ["
// /*jslint convert*/let aa=+new Date();
// ", "post_u_plus", "unexpected_a_before_b", "new", 26]

            warn("unexpected_a_before_b", thing, "+", "new");
        } else if (
            right.constant ||
            right.id === "{" ||
            (right.id === "[" && right.arity !== "binary")
        ) {

// test_cause:
// ["/*jslint convert*/aa=+{};", "post_u_plus", "unexpected_a", "+", 22]

            warn("unexpected_a", thing, "+");
        }
    }

    function post_u_unary(thing) {
        if (thing.id === "`") {
            if (thing.expression.every(function (thing) {
                return thing.constant;
            })) {
                thing.constant = true;
            }
        } else if (thing.id === "!") {
            if (thing.expression.constant === true) {

// test_cause:
// ["let aa=!0;", "post_u_unary", "unexpected_a", "!", 8]

                warn("unexpected_a", thing);
            }
        } else if (thing.id === "!!") {
            if (!option_dict.convert) {

// test_cause:
// ["let aa= !!0;", "post_u_unary", "expected_a_b", "!!", 9]
// ["let aa=!!0;", "post_u_unary", "expected_a_b", "!!", 8]

                warn("expected_a_b", thing, "Boolean(...)", "!!");
            }
        } else if (
            thing.id !== "[" &&
            thing.id !== "{" &&
            thing.id !== "function" &&
            thing.id !== "new"
        ) {
            if (thing.expression.constant === true) {
                thing.constant = true;
            }
        }
    }

    function pre_a_bitwise(thing) {

// These are the bitwise operators.

        switch (!option_dict.bitwise && thing.id) {
        case "&":
        case "&=":
        case "<<":
        case "<<=":
        case ">>":
        case ">>=":
        case ">>>":
        case ">>>=":
        case "^":
        case "^=":
        case "|":
        case "|=":
        case "~":

// test_cause:
// ["0&0", "pre_a_bitwise", "unexpected_a", "&", 2]
// ["0&=0", "pre_a_bitwise", "unexpected_a", "&=", 2]
// ["0<<0", "pre_a_bitwise", "unexpected_a", "<<", 2]
// ["0<<=0", "pre_a_bitwise", "unexpected_a", "<<=", 2]
// ["0>>0", "pre_a_bitwise", "unexpected_a", ">>", 2]
// ["0>>=0", "pre_a_bitwise", "unexpected_a", ">>=", 2]
// ["0>>>0", "pre_a_bitwise", "unexpected_a", ">>>", 2]
// ["0>>>=0", "pre_a_bitwise", "unexpected_a", ">>>=", 2]
// ["0^0", "pre_a_bitwise", "unexpected_a", "^", 2]
// ["0^=0", "pre_a_bitwise", "unexpected_a", "^=", 2]
// ["0|0", "pre_a_bitwise", "unexpected_a", "|", 2]
// ["0|=0", "pre_a_bitwise", "unexpected_a", "|=", 2]
// ["~0", "pre_a_bitwise", "unexpected_a", "~", 1]

            warn("unexpected_a", thing);
            break;
        }
        if (
            thing.id !== "(" &&
            thing.id !== "&&" &&
            thing.id !== "||" &&
            thing.id !== "=" &&

// PR-514 - Bugfix - Skip the 'of' or 'in' node of a for-loop-head, so
// 'for (aa of bb < cc)' does not warn on its own 'of', like the const form.

            thing.for_init !== true &&
            Array.isArray(thing.expression) &&
            thing.expression.length === 2 &&
            (
                relationop[thing.expression[0].id] === true ||
                relationop[thing.expression[1].id] === true
            )
        ) {

// test_cause:
// ["0<0<0", "pre_a_bitwise", "unexpected_a", "<", 4]

            warn("unexpected_a", thing);
        }
    }

    function pre_b_binary(thing) {
        let left;
        let right;
        let value;
        if (relationop[thing.id] === true) {
            left = thing.expression[0];
            right = thing.expression[1];
            if (left.id === "NaN" || right.id === "NaN") {

// test_cause:
// ["NaN===NaN", "pre_b_binary", "number_isNaN", "===", 4]

                warn("number_isNaN", thing);
            } else if (left.id === "typeof") {
                if (right.id !== "(string)") {
                    if (right.id !== "typeof") {

// test_cause:
// ["typeof 0===0", "pre_b_binary", "expected_string_a", "0", 12]
// ["typeof 0===0;", "pre_b_binary", "expected_string_a", "0", 12]

                        warn("expected_string_a", right);
                    }
                } else {
                    value = right.value;
                    if (value === "null" || value === "undefined") {

// test_cause:
// ["
// typeof aa==="undefined"
// ", "pre_b_binary", "unexpected_typeof_a", "undefined", 13]

                        warn("unexpected_typeof_a", right, value);
                    } else if (
                        value !== "bigint" &&
                        value !== "boolean" &&
                        value !== "function" &&
                        value !== "number" &&
                        value !== "object" &&
                        value !== "string" &&
                        value !== "symbol"
                    ) {

// test_cause:
// ["typeof 0===\"aa\"", "pre_b_binary", "expected_type_string_a", "aa", 12]

                        warn("expected_type_string_a", right, value);
                    }
                }
            }
        }
    }

    function pre_b_eqeq(thing) {

// test_cause:
// ["0==0", "pre_b_eqeq", "expected_a_b", "==", 2]

        warn("expected_a_b", thing, "===", "==");
    }

    function pre_b_in(thing) {
        if (!thing.for_init) {

// test_cause:
// ["aa in aa", "pre_b_in", "infix_in", "in", 4]

            warn("infix_in", thing);
        }
    }

    function pre_b_instanceof(thing) {

// test_cause:
// ["0 instanceof 0", "pre_b_instanceof", "unexpected_a", "instanceof", 3]

        warn("unexpected_a", thing);
    }

    function pre_b_noteq(thing) {

// test_cause:
// ["0!=0", "pre_b_noteq", "expected_a_b", "!=", 2]

        warn("expected_a_b", thing, "!==", "!=");
    }

    function pre_b_of(thing) {
        if (!thing.for_init) {

// test_cause:
// ["0 of 0", "pre_b_of", "unexpected_a", "of", 3]

            warn("unexpected_a", thing);
        }
    }

    function pre_b_or(thing) {
        thing.expression.forEach(function (thang) {
            if (thang.id === "&&" && !thang.wrapped) {

// test_cause:
// ["0&&0||0", "pre_b_or", "wrap_subexpression_a_b", "||", 2]

                warn("wrap_subexpression_a_b", thang, "&&", "||");
            }
        });
    }

    function pre_s_for(thing) {

// PR-504 - Add hidden scope_block for:
// - for-variable

        scope_block = scope_block_push(thing, false);
        if (thing.for_semicolon) {
            walk_statement(thing.for_semicolon[0]);
            walk_expression(thing.for_semicolon[1]);
        }
        if (thing.for_of) {
            switch (thing.for_of.id) {
            case "const":
            case "let":
            case "var":

// PR-514 - Bugfix - Walk the iterable of destructured 'for (const [aa] of bb)',
// which <stmt_var> keeps in <expression>, and <post_s_var> does not walk. Walk
// it before <post_s_var> marks the names alive, to catch temporal_dead_zone_a.

                walk_expression(thing.for_of.expression);
                post_s_var(thing.for_of);
                break;
            default:
                walk_expression(thing.for_of);
            }
        }
    }

    function pre_s_function(thing) {

// test_cause:
// ["()=>0", "pre_s_function", "(live)", "", 0]
// ["(function (){}())", "pre_s_function", "(live)", "", 0]
// ["function aa(){}", "pre_s_function", "(live)", "", 0]

        if (thing.arity === "statement" && !scope_block.function_body) {

// test_cause:
// ["if(0){function aa(){}}", "pre_s_function", "unexpected_a", "function", 7]

            warn("unexpected_a", thing);
        }

// PR-504 - Add hidden scope_block for:
// - function-parameter

        scope_block = scope_block_push(thing.scope_name, false);
        scope_block = scope_block_push(thing, false);
        scope_function = scope_function_push(thing, false);
        if (thing.extra === "get") {
            if (thing.parameter_count !== 0) {

// test_cause:
// ["
// /*jslint getset*/
// aa={get aa(aa){}}
// ", "pre_s_function", "bad_get", "function", 9]

                warn("bad_get", thing);
            }
        } else if (thing.extra === "set") {

// PR-514 - Bugfix - A setter's one parameter cannot be a rest-parameter, a
// SyntaxError. Read <parameter_rest>, since <name_list> flattens destructuring
// and cannot tell a rest-parameter from a valid rest-element inside one.

            if (thing.parameter_count !== 1 || thing.parameter_rest) {

// test_cause:
// ["
// /*jslint getset*/
// aa={set aa(){}}
// ", "pre_s_function", "bad_set", "function", 9]
// ["
// /*jslint getset*/
// aa={set aa(...aa){}}
// ", "pre_s_function", "bad_set", "function", 9]

                warn("bad_set", thing);
            }
        }

// 4.par.2 - Mark 'alive', the function-parameter, after destructuring.

        post_s_var(thing);
    }

    function pre_v_var(thing) {
        const the_variable = name_lookup(thing);
        if (the_variable !== undefined) {
            thing.variable = the_variable;
            the_variable.used = true;
        }
    }

    function walk_expression(thing) {
        if (thing) {
            if (Array.isArray(thing)) {

// test_cause:
// ["(function(){}())", "walk_expression", "(live)", "", 0]
// ["0&&0", "walk_expression", "(live)", "", 0]

                thing.forEach(walk_expression);
            } else {
                preamble(thing);
                walk_expression(thing.expression);

// PR-414 - Bugfix - Fix fart-body not being walked.

                if (thing.id === "function" || thing.id === "=>") {

// test_cause:
// ["aa=()=>0", "walk_expression", "(live)", "", 0]
// ["aa=function(){}", "walk_expression", "(live)", "", 0]

// Recurse walk_statement.

                    walk_statement(thing.block);
                }
                if (
                    thing.arity === "preassign" || thing.arity === "postassign"
                ) {

// test_cause:
// ["if(++aa){}", "walk_expression", "unexpected_a", "++", 4]
// ["if(--aa){}", "walk_expression", "unexpected_a", "--", 4]
// ["if(aa++){}", "walk_expression", "unexpected_a", "++", 6]
// ["if(aa--){}", "walk_expression", "unexpected_a", "--", 6]

                    warn("unexpected_a", thing);
                } else if (
                    thing.arity === "statement" ||
                    thing.arity === "assignment"
                ) {

// test_cause:
// ["aa[aa=0]", "walk_expression", "unexpected_statement_a", "=", 6]

                    warn("unexpected_statement_a", thing);
                }

// test_cause:
// ["aa=0", "walk_expression", "(live)", "", 0]

                postamble(thing);
            }
        }
    }

    function walk_statement(thing) {
        if (!thing) {
            return;
        }
        if (Array.isArray(thing)) {

// test_cause:
// ["+[]", "walk_statement", "(live)", "", 0]

// Recurse walk_statement.

            thing.forEach(walk_statement);
            return;
        }

// PR-504 - Add hidden scope_block for:
// - label-name

        if (thing.label_name) {
            scope_block = scope_block_push(thing.label_name, false);
        }
        if (thing.scope_block) {
            scope_block = scope_block_push(thing, false);
        }
        preamble(thing);
        walk_expression(thing.expression);
        if (thing.arity === "binary") {
            if (thing.id !== "(") {

// test_cause:
// ["0&&0", "walk_statement", "unexpected_expression_a", "&&", 2]

                warn("unexpected_expression_a", thing);
            }
        } else if (
            thing.arity !== "statement" &&
            thing.arity !== "assignment" &&
            thing.id !== "import"
        ) {

// test_cause:
// ["!0", "walk_statement", "unexpected_expression_a", "!", 1]
// ["+[]", "walk_statement", "unexpected_expression_a", "+", 1]
// ["+new aa()", "walk_statement", "unexpected_expression_a", "+", 1]
// ["0", "walk_statement", "unexpected_expression_a", "0", 1]
// ["typeof 0", "walk_statement", "unexpected_expression_a", "typeof", 1]

            warn("unexpected_expression_a", thing);
        }

// Recurse walk_statement.

        walk_statement(thing.block);
        walk_statement(thing.else);
        postamble(thing);
        if (thing.scope_block) {
            scope_block = scope_block_pop();
        }
        if (thing.label_name) {
            scope_block = scope_block_pop();
        }
    }

    postaction = action(posts);
    postamble = amble(posts);
    preaction = action(pres);
    preamble = amble(pres);
    postaction("assignment", "(all)", post_a_assignment);
    postaction("assignment", "+=", post_a_pluseq);
    postaction("binary", "&&", post_b_and);
    postaction("binary", "(", post_b_lparen);
    postaction("binary", "(all)", post_b_binary);
    postaction("binary", "=>", post_s_function);
    postaction("binary", "[", post_b_lbracket);
    postaction("binary", "||", post_b_or);
    postaction("postassign", "(all)", post_p_update);
    postaction("preassign", "(all)", post_p_update);
    postaction("statement", "const", post_s_var);
    postaction("statement", "export", post_s_export_toplevel);
    postaction("statement", "for", post_s_for);
    postaction("statement", "function", post_s_function);
    postaction("statement", "import", post_s_import);
    postaction("statement", "let", post_s_var);
    postaction("statement", "try", post_s_try);
    postaction("statement", "var", post_s_var);
    postaction("ternary", "(all)", post_t_ternary);
    postaction("unary", "(all)", post_u_unary);
    postaction("unary", "+", post_u_plus);
    postaction("unary", "function", post_s_function);
    preaction("assignment", "(all)", pre_a_bitwise);
    preaction("binary", "!=", pre_b_noteq);
    preaction("binary", "(all)", pre_a_bitwise);
    preaction("binary", "(all)", pre_b_binary);
    preaction("binary", "==", pre_b_eqeq);
    preaction("binary", "=>", pre_s_function);
    preaction("binary", "in", pre_b_in);
    preaction("binary", "instanceof", pre_b_instanceof);
    preaction("binary", "of", pre_b_of);
    preaction("binary", "||", pre_b_or);
    preaction("statement", "for", pre_s_for);
    preaction("statement", "function", pre_s_function);
    preaction("unary", "function", pre_s_function);
    preaction("unary", "~", pre_a_bitwise);
    preaction("variable", "(all)", pre_v_var);

// Init block_stack, function_stack.

    block_stack.length = 0;
    function_stack.length = 0;
    scope_block = scope_block_push(token_global, false);
    scope_function = scope_function_push(token_global, false);

// Walk the token_tree.

    walk_statement(state.token_tree);

// Cleanup block_stack, function_stack.

    jslint_assert(
        block_stack.length === 1,
        `block_stack.length=${block_stack.length}.`
    );
    jslint_assert(
        function_stack.length === 1,
        `function_stack.length=${function_stack.length}.`
    );
    block_stack.length = 0;
    function_stack.length = 0;
}

function jslint_phase5_whitage(state) {

// PHASE 5. Check whitespace between tokens in <token_list>.

    const {
        artifact,
        block_list,
        option_dict,
        token_global,
        token_list,
        warn
    } = state;
    const indent_stack = [];
    let closer = "(end)";
    let dot_depth = 0;
    let indentage;
    let left = token_global;
    let margin = 0;
    let mode_indent = (

// PR-330 - Allow 2-space indent.

        option_dict.indent2
        ? 2
        : 4
    );
    let nr_comments_skipped = 0;
    let open = true;
    let opening = true;
    let right;

// This is the set of infix operators that require a space on each side.

    let spaceop = object_assign_from_list(empty(), [
        "!=", "!==",
        "%", "%=",
        "&", "&&", "&&=", "&=",
        "*", "**", "**=", "*=",
        "+=",
        "-=",
        "/", "/=",
        "<", "<<", "<<=", "<=",
        "=", "==", "===", "=>",
        ">", ">=", ">>", ">>=", ">>>", ">>>=",
        "??", "??=",
        "^", "^=",
        "|", "|=", "||", "||="
    ], true);

    function at_margin(fit) {
        const at = margin + fit;
        if (right.from !== at) {
            return expected_at(at);
        }
    }

    function delve(the_block) {
        Object.keys(the_block.context).forEach(function (id) {
            const name = the_block.context[id];
            if (id !== "ignore" && name.scope_declared === the_block) {

// test_cause:
// ["function aa(aa) {return aa;}", "delve", "(live)", "", 0]

                if (!name.used) {

// test_cause:
// ["function aa(){bb:while(aa){aa();}}", "delve", "unused_a", "bb", 15]
// ["function aa(bb){return;}", "delve", "unused_a", "bb", 13]
// ["let aa;", "delve", "unused_a", "aa", 5]
// ["let aa=0;[aa]=0;", "delve", "unused_a", "aa", 5]
// ["let aa=0;try{aa();}catch(bb){aa();}", "delve", "unused_a", "bb", 26]

                    warn("unused_a", name);
                } else if (!name.assigned) {

// test_cause:
// ["let aa;aa&&=0;aa();", "delve", "unassigned_var_a", "aa", 5]
// ["let aa;aa();", "delve", "unassigned_var_a", "aa", 5]

                    warn("unassigned_var_a", name);
                }
            }
        });
    }

    function expected_at(at) {

// PR-510 - deadcode-confirmed - <right> is always assigned first. The whitage
// walk starts in one place, the <token_list>.forEach whose first statement is
// <right> = <the_token>, and every route to <expected_at> runs inside it.
//
// deadcode-revive - Call <expected_at>, or anything that reaches it, from
// outside that forEach. A pre-pass or post-pass indent check would do it, and
// <right> would hold whatever the last token left there, or undefined.
//
// if (right === undefined) {
//     right = token_nxt;
// }

        jslint_assert(
            !(right === undefined),
            `Expected !(right === undefined).`
        );

// test_cause:
// ["
// let aa;
//   aa();
// ", "expected_at", "expected_a_at_b_c", "aa", 3]
// ["let[aa=0]=0;", "expected_at", "expected_a_at_b_c", "]", 9]
// ["let{aa:bb}=0;", "expected_at", "expected_a_at_b_c", "}", 10]

        warn(
            "expected_a_at_b_c",
            right,
            artifact(right),
            at,
            right.from
        );
    }

    function no_space_only() {
        if (
            left.id !== "(global)" &&
            left.nr + 1 === right.nr &&
            (
                left.line !== right.line ||
                left.thru !== right.from
            )
        ) {

// test_cause:
// ["String( 0);", "no_space_only", "unexpected_space_a_b", "0", 9]

            warn(
                "unexpected_space_a_b",
                right,
                artifact(left),
                artifact(right)
            );
        }
    }

    function one_space() {
        if (left.line === right.line || !open) {
            if (left.thru + 1 !== right.from && nr_comments_skipped === 0) {

// test_cause:
// ["String(0,0);", "one_space", "expected_space_a_b", "0", 10]

                warn(
                    "expected_space_a_b",
                    right,
                    artifact(left),
                    artifact(right)
                );
            }
            return;
        }
        if (right.from !== margin) {

// test_cause:
// ["
// let aa={
// aa:
// 0};
// ", "one_space", "(live)", "", 0]

            expected_at(margin);
        }
    }

    function one_space_only() {
        if (left.line !== right.line || left.thru + 1 !== right.from) {
            warn("expected_space_a_b", right, artifact(left), artifact(right));
        }
    }

    function whitage_closer() {

// test_cause:
// ["String(0);", "whitage_closer", "(live)", "", 0]
// ["let aa=[0];", "whitage_closer", "(live)", "", 0]
// ["let aa=`${0}`;", "whitage_closer", "(live)", "", 0]
// ["let aa={String};", "whitage_closer", "(live)", "", 0]

// If right is a closer, then pop the previous state.

        indentage = indent_stack.pop();
        closer = indentage.closer;
        margin = indentage.margin;
        open = indentage.open;
        opening = indentage.opening;

// Commit 3903449a - Cleanup indent for multiline-method-chaining.

        if (dot_depth > 1) {
            dot_depth -= 1;
        }
        if (opening && right.id !== ";") {

// test_cause:
// ["
// String(
// 0);
// ", "whitage_closer", "(live)", "", 0]

            at_margin(
                indentage.dot_depth === 1

// Commit 3903449a - Cleanup indent for multiline-method-chaining.

                ? mode_indent
                : 0
            );
            return;
        }

// test_cause:
// ["String( );", "whitage_closer", "(live)", "", 0]

        no_space_only();
    }

    function whitage_default() {

// The open and close pairs.

        switch (left.id) {
        case "${":
        case "(":
        case "[":
        case "{":
            whitage_opener();
            return;
        }
        if (right.id === closer) {
            whitage_closer();
            return;
        }

// Left is not an opener, and right is not a closer.
// The nature of left and right will determine the space between them.

        if (right.statement === true) {
            if (left.id === "else") {

// test_cause:
// ["
// let aa=0;if(aa){aa();}else if(aa){aa();}
// ", "whitage_default", "(live)", "", 0]

                one_space_only();
                return;
            }

// test_cause:
// ["let aa;", "whitage_default", "(live)", "", 0]

            at_margin(0);
            open = false;
            return;
        }

// If left is ',' or ';' or right is a statement, then if open,
// right must go at the margin, or if closed, a space between.

        if (right.switch) {
            at_margin(-mode_indent);
            return;
        }
        if (right.role === "label") {
            if (right.from !== 0) {

// test_cause:
// ["
// function aa(){
//     aa();bb:while(aa){aa();}}
// ", "whitage_default", "(live)", "", 0]

                expected_at(0);
            }
            return;
        }
        if (left.id === ",") {
            if (
                !open ||
                (closer === "]" && left.line === right.line)
            ) {

// test_cause:
// ["String(0,0);", "whitage_default", "(live)", "", 0]

                one_space();
                return;
            }

// test_cause:
// ["
// String(
// 0,0);
// ", "whitage_default", "(live)", "", 0]

            return;
        }

// If right is a ternary operator, line it up on the margin.

        if (right.arity === "ternary") {
            if (open) {

// test_cause:
// ["
// String(
// String?0:1);
// ", "whitage_default", "(live)", "", 0]

                at_margin(0);
                return;
            }

// test_cause:
// ["String(String?0:1);", "whitage_default", "use_open", "?", 14]

            warn("use_open", right);
            return;
        }
        if (
            left.id === "." ||
            left.id === "?." ||
            left.id === "..." ||
            right.id === "," ||
            right.id === ";" ||
            right.id === ":" ||
            (
                right.arity === "binary" &&
                (right.id === "(" || right.id === "[")
            ) ||
            (
                right.arity === "function" &&
                left.id !== "function"
            )
        ) {

// test_cause:
// ["String(...String);", "whitage_default", "(live)", "", 0]

            no_space_only();
            return;
        }
        if (right.id === "." || right.id === "?.") {
            if (left.line === right.line) {

// test_cause:
// ["String?.aa();", "whitage_default", "(live)", "", 0]

                no_space_only();
                return;
            }
            at_margin(mode_indent);
            return;
        }
        if (left.id === ";") {
            if (open) {

// test_cause:
// ["
// function aa() {
//     for (
//         let bb = 0;
// bb < 0;
//         bb += 1
//     ) {
//         aa(bb);
//     }
// }
// ", "whitage_default", "(live)", "", 0]

                at_margin(0);
            }
            return;
        }
        if (left.getset === true) {

// PR-514 - Bugfix - On one line, <one_space> still lets a comment sit between
// the 'get' or 'set' and its name.

            if (left.line === right.line) {

// test_cause:
// ["
// /*jslint getset*/
// String({get aa() {
//     return;
// }});
// ", "whitage_default", "(live)", "", 0]

                one_space();
            } else {

// test_cause:
// ["
// /*jslint getset*/
// String({
//     get
//     aa() {
//         return;
//     }
// });
// ", "one_space_only", "expected_space_a_b", "aa", 5]

                one_space_only();
            }
            return;
        }
        if (
            left.arity === "ternary" ||
            left.id === "case" ||
            left.id === "catch" ||
            left.id === "else" ||
            left.id === "finally" ||
            left.id === "while" ||
            left.id === "await" ||
            right.id === "catch" ||
            right.id === "else" ||
            right.id === "finally" ||
            (right.id === "while" && !right.statement) ||
            (left.id === ")" && right.id === "{")
        ) {

// test_cause:
// ["if(String()){String();}", "whitage_default", "(live)", "", 0]

            one_space_only();
            return;
        }
        if (

// There is a space between left and right.

            spaceop[left.id] === true ||
            spaceop[right.id] === true ||
            (
                left.arity === "binary" &&
                (left.id === "+" || left.id === "-")
            ) ||
            (
                right.arity === "binary" &&
                (right.id === "+" || right.id === "-")
            ) ||
            left.id === "function" ||
            left.id === ":" ||
            left.id === "async" ||
            (
                (
                    left.identifier ||
                    left.id === "(string)" ||
                    left.id === "(number)"
                ) &&
                (
                    right.identifier ||
                    right.id === "(string)" ||
                    right.id === "(number)"
                )
            ) ||
            (left.arity === "statement" && right.id !== ";")
        ) {

// test_cause:
// ["let aa=0;", "whitage_default", "(live)", "", 0]

            one_space();
            return;
        }
        if (left.arity === "unary" && left.id !== "`") {
            no_space_only();
            return;
        }
    }

    function whitage_opener() {

// test_cause:
// ["String();", "whitage_opener", "(live)", "", 0]
// ["String(0);", "whitage_opener", "(live)", "", 0]
// ["let aa=[0];", "whitage_opener", "(live)", "", 0]
// ["let aa=[];", "whitage_opener", "(live)", "", 0]
// ["let aa=`${0}`;", "whitage_opener", "(live)", "", 0]
// ["let aa={String};", "whitage_opener", "(live)", "", 0]
// ["let aa={};", "whitage_opener", "(live)", "", 0]

        opening = left.open || (left.line !== right.line);
        indentage = {
            closer,
            dot_depth,
            margin,
            open,
            opening
        };
        indent_stack.push(indentage);

// Commit 3903449a - Cleanup indent for multiline-method-chaining.

        if (dot_depth >= 1) {
            dot_depth += 1;
            if (dot_depth === 2) {
                margin += mode_indent;
            }
        }
        switch (left.id) {
        case "${":
            closer = "}";
            break;
        case "(":
            closer = ")";
            break;
        case "[":
            closer = "]";
            break;
        case "{":
            closer = "}";
            break;
        }
        if (right.id === closer) {
            whitage_closer();
            return;
        }
        if (opening) {

// test_cause:
// ["
// String(
// 0);
// ", "whitage_opener", "(live)", "", 0]

            open = true;
            margin += mode_indent;
            if (right.role === "label") {
                if (right.from !== 0) {

// test_cause:
// ["
// function aa(){
//  bb:while(aa){aa();}}
// ", "whitage_opener", "(live)", "", 0]

                    expected_at(0);
                }
            } else if (right.switch) {
                at_margin(-mode_indent);
            } else {
                at_margin(0);
            }
            return;
        }
        if (
            (right.statement || right.role === "label") &&
            (!right.for_init || left.line !== right.line)
        ) {

// test_cause:
// ["
// function aa(){bb:while(aa){aa();}}
// ", "whitage_opener", "expected_line_break_a_b", "aa", 28]

            warn(
                "expected_line_break_a_b",
                right,
                artifact(left),
                artifact(right)
            );
        }
        open = false;

// test_cause:
// ["String(0);", "whitage_opener", "(live)", "", 0]

        no_space_only();
    }

// unassigned_or_unused();
// Delve into the functions looking for variables that were not assigned or
// used. If the file imports or exports, then its global object is also delved.

// PR-502 - Tighten warning of unused variables to be always on.

    block_list.forEach(delve);
    if (option_dict.white) {
        return;
    }

// whitage();
// Go through the token list, looking at usage of whitespace.

    token_list.forEach(function (the_token) {
        right = the_token;
        if (right.id === "(comment)" || right.id === "(end)") {
            nr_comments_skipped += 1;
            return;
        }

// If left is an opener and right is not the closer, then push the previous
// state. If the token following the opener is on the next line, then this is
// an open form. If the tokens are on the same line, then it is a closed form.
// Open form is more readable, with each item (statement, argument, parameter,
// etc) starting on its own line. Closed form is more compact. Statement blocks
// are always in open form.

        whitage_default();

// Commit 3903449a - Cleanup indent for multiline-method-chaining.

        if (left.line !== right.line) {

// PR-511 - Binary operators at end-of-line - A tagged-megastring is a binary
// '`' whose right side is the megastring. Moving its backtick up would put the
// line break INSIDE the megastring and change its value, so it is excluded.

            if (
                option_dict.beta &&
                right.arity === "binary" &&
                right.id !== "." &&
                right.id !== "?." &&
                right.id !== "`"
            ) {

// test_cause:
// ["
// let aa = [
//     0
//     + 0
// ];
// ", "jslint_phase5_whitage", "expected_a_at_end", "+", 5]

                warn(
                    "expected_a_at_end",
                    right,
                    artifact(right),
                    undefined,
                    left.line,
                    left.thru
                );
            }
            dot_depth = 0;
            switch (right.id) {
            case ".":
            case "?.":
                dot_depth = dot_depth || 1;
                break;
            }
        }
        nr_comments_skipped = 0;
        delete left.alive;
        delete left.assigned;
        delete left.open;
        delete left.used;
        left = right;
    });
    jslint_assert(
        indent_stack.length === 0,
        `indent_stack.length=${indent_stack.length}.`
    );
}

// PR-509 - Add function jslint_phase6_autofix.

function jslint_phase6_autofix(state) {

// PHASE 6. Autofix whitespace-warnings in <source>, and return the result.

    const line_crlf = jslint_rgx_crlf.exec(state.source)?.[0] || "\n";
    const line_list = state.line_list.map(function ({
        line_source
    }) {
        return line_source;
    });
    const warning_list = state.warning_list;
    if (warning_list.length === 0) {
        return;
    }
    for (const {code} of warning_list) {
        if (!jslint_autofix_warning_list.includes(code)) {
            return;
        }
    }

// Apply each fix RIGHT-TO-LEFT within a line, so an earlier fix cannot
// invalidate a later fix's column, and BOTTOM-UP across lines, so every line
// a splice shifts has already been visited.

    warning_list.slice().sort(function (aa, bb) {
        return bb.line - aa.line || bb.column - aa.column;
    }).forEach(function ({
        a,
        b,
        c,
        code,
        column,
        d,
        line
    }) {
        const ii = column - 1;
        const line_source = line_list[line];
        let indentage_at;
        let jj = ii;
        switch (code) {
        case "expected_a_at_b_c":

// expected_a_at_b_c is indentation. <at_margin>, <one_space> and the two label
// callers of <expected_at> warn a token that belongs at a margin, and a label
// can be mid-line, such as 'cc:' after 'bb();'. Unless a warning such as
// weird_loop blocks autofix, that reaches here, so keep the mid-line branch.

            indentage_at = line_source.length - line_source.trimStart().length;

// A MID-LINE token cannot be re-indented, but it does not need to be skipped,
// since all four callers warn a token that belongs AT a margin and therefore
// on its OWN line. So split first and indent the remainder, which also lands a
// trailing closer correctly, and is what line-breaks a single-line ternary.

            if (ii !== indentage_at) {
                line_list.splice(
                    line,
                    1,
                    line_source.slice(0, ii).replace((/ +$/), ""),
                    " ".repeat(b) + line_source.slice(ii)
                );
                return;
            }
            line_list[line] = " ".repeat(b) + line_source.trimStart();
            return;
        case "expected_a_at_end":

// PR-511 - Move the line-leading operator to just after its left operand, which
// ends at line <c>, column <d>, and before any trailing comment there.

            line_list[c] = (
                line_list[c].slice(0, d) + " " + a +
                line_list[c].slice(d).replace((/ +$/), "")
            );
            line_list[line] = (
                line_source.slice(0, ii) +
                line_source.slice(ii + a.length).replace((/^ /), "")
            );

// An operator left ALONE on its line would leave a blank line behind.

            if (line_list[line].trim() === "") {
                line_list.splice(line, 1);
            }
            return;
        case "expected_line_break_a_b":

// Split the line at the token. The new line lands unindented and the
// expected_a_at_b_c pass re-indents it on the NEXT recursion - that division
// of labour is why autofix iterates rather than trying to be complete in one
// pass.

            line_list.splice(
                line,
                1,
                line_source.slice(0, ii).replace((/ +$/), ""),
                line_source.slice(ii)
            );
            return;
        }

// Walk back over the whitespace-run immediately before the token.

        while (
            jj > 0 &&
            (line_source[jj - 1] === " " || line_source[jj - 1] === "\t")
        ) {
            jj -= 1;
        }

// A run reaching column 0 is INDENTATION or a line-join, not a gap between
// two tokens on one line. Leave it to a future jslint_autofix_warning_list
// entry.

        if (jj === 0) {
            return;
        }
        line_list[line] = (
            line_source.slice(0, jj) +
            (
                code === "expected_space_a_b"
                ? " "
                : ""
            ) +
            line_source.slice(ii)
        );
    });

// PR-511 - jslint-autofix - Append <line_crlf> to end of code, if missing.

    if (line_list[line_list.length - 1] !== "") {
        line_list.push("");
    }
    return line_list.slice(jslint_fudge).join(line_crlf);
}

function jslint_report({
    autofix,
    exports,
    froms,
    functions,
    global,
    json,
    module,
    property,
    stop,
    warnings
}) {

// This function will create human-readable, html-report
// for warnings, properties, and functions from jslint-result-object.
//
// Example usage:
//  let result = jslint("console.log('hello world')");
//  let html = jslint_report(result);

    const autofix_blocked = autofix && warnings.some(function ({
        code
    }) {
        return !jslint_autofix_warning_list.includes(code);
    });
    let html = "";
    let length_80 = 1111;

    function address(line = 1, column = 1) {

// This function will create HTML address element from <line> and <column>

        return `<address>${Number(line)}: ${Number(column)}</address>`;

    }

    function detail(title, list) {
        return (
            (Array.isArray(list) && list.length > 0)
            ? (

// Google Lighthouse Accessibility - <dl>'s do not contain only properly-ordered
// <dt> and <dd> groups, <script>, <template> or <div> elements.

                "<dl>" +
                "<dt>" + htmlEscape(title) + "</dt>" +
                "<dd>" + list.map(htmlEscape).join(", ") + "</dd>" +
                "</dl>"
            )
            : ""
        );
    }

    html += String(`
<style class="JSLINT_REPORT_STYLE">
/* jslint utility2:true */
/*csslint box-model: false, ids:false */
/*csslint ignore:start*/
@font-face {
    font-display: swap;
    font-family: "Daley";
    src: url(
"data:font/woff2;base64,d09GMgABAAAAABy4AA4AAAAAThwAABxiAAEAAAAAAAAAAAAA\
AAAAAAAAAAAAAAAABmAAgiQINAmcDBEICuc41DEBNgIkA4R2C4I+AAQgBYkuByAMgScfYUIF\
7NgjsHGAbcDVFkXZ5Jwd+P96IGPc9rl9ETBEaCzCJkvY2UpziRZ7zftZWk8052U9+NqX6vXL\
KDflSQnlJ0bP+QnPQAy744n9mup6H9PaCDFwM5zjf8exB89bZ1cdrYOP0NgnuRDRWlk9u/fE\
llkxqmfH8lmRQ/DAmER9opk9wR6suc1LvTiXNEe1vbhUCH2USgnEwH3vUm05JQqejGvZvOtz\
7sIKEGgLdDNl/IrfqWVZG/wr42ekomEm91VA1p4LhHBuFzHF8//u7vvbREHMQqGtNLmiOOD/\
X7WWiwqyCE98qt0jk5JJmgR5WJJElBmzRb1F7a66MmSLTNWZ2XSHfKBSKHoVteSEJ6EOdvVw\
fNZOtXKDe39jXdRlkmMnOWIOFBgeEK/b0mFsgffnPyyAitNyutKky7J8a8MSEkAKGLgfptnS\
/gDRSo7vwdNUmQDB7oP6pK7QF5d9SrY8M/tkrXcurSIQAmX7tz7pd33LIB7GQkBQ/k81s/0D\
gpt4gbw7x0Cn/PocitK5KIGPGQIzQzAMuCeC2ERAidx9TySVqX06goT0SFFOOV9Kuxdi5Rg7\
l6n3c+nKRemidOm2dtFV1jXMk4rP2m6RJ8xEdPYONLTbeMgaJ1nwS2W4su3MHwqkkvJ2PdDU\
r7pgAnVRt4Kh789FXlD0r3p6jUtNO19O1s74U9pnIxqFpw+mBgF+8y30PAyw1dzlknLLVcSB\
J2OuCr9eV5Efew6cOGd47ZEfhrW7HXI+FBNFvWgWnugUU4UvlrV63niv2ZPeKu8M76y/HQaG\
weU+4Gzp+Y+cfb9R9djDWcd1Svr1xG7l+j/yf3eM996548qlC+dOzOqQ8//Lo0uaSEQCFuLD\
/bXyWhJ6aPmyaRonVPxGABFL4/0slcKI6f+PmT0M+QRsplmWnv4F49VT+JsPifoa6aeyr2Hz\
EeLdP1FEOV/ZN+c9sAuoNh0BRS0xgCCc9wME5s0HOKj/wc0fWYsTbFQpsZL5SayJPkL45kDo\
DcJJ10MvD0ZSq7FEIr1TfqZ7NC6s75zSp8viaNO5/PczYCV9z6NTa0KBdnGBg6kbdeBkRLfU\
qRd3D9Pqw5jWCc5WM/i95OE8731MBd1u2EmsXIa5dCvavY32U1Ytza4nfbERg6OVRZka7jq0\
r2FcXNDyEhXheaHtaU1o1kvO9MuBOHqugLUEzN+4jznu0oK9wZPur1lWVFfxl8lZzn2XwcjZ\
Csg/RJy0mAMMmgnqXS8ELhOCRUSLzvsM5gAPudEh2lVoRxGgyUVnArZMruE0YS1PqFMD3upb\
jVoecGj1KpWl6/ZysuyzkG4SGA4bps6FBQSg4e4IxNUgdmosmoDn0TpIex/s1BFau6GBNO4z\
cvWXypm4hEg5k3llelySFqNmUtRZ3PHBA7p4MBX1nK4awwAV6kWzIVbUA67A55QKYbMsgVaH\
c1ZxKuZ0DCyqxCsJjLyCEY36gf0wjAu3t0zemc87PmBCJbU9Lso0YAaYJUx8wsR02hYz5hGy\
Js0+A4uHGZgfuf5SOR9iBQuLhpOExaIFrHj6JlXanebzGHp2ELDh6av09PVE1fmdsj2oHRWs\
fOtYrV6wRCyx7XogHqvpnZiPBBdNcL6kIoS9UI/DOIlumlveSgv9oqMBYp7WZ2fGxAXmZmaG\
OCyJG6+wAszZFCQw/EXVjx+YA2uVyN6bhNWiZhgtYjAwR5U/7uV1scghiTGiAPZbA5ZqHw5u\
Yu1cDjhRwREBFyq2wa0R8GgceDUKPo2BX+MhoAkQ1EQIaZqVHMwH3xM+P32TTA34tmOMNZ4n\
mHXqn49fmE3qX1+wMNYoYetOsPx6wxKzkURImERJIjGSSJwkkiCJJEkiKZJImiSSIYlkSYqK\
UBu0UOopuLMmasiJW0PMFOO2UgbDif2NaQUqkBbyaGjdTUvuyamEQwCq9DWsxsG9qPt+VFqV\
6cIsXcyWujWIEtNFdeia9ssNrJUpe3IDMPQZOReC8x+qvt17drPWdcHeL0gTarWwoQ6o828o\
0EJzrA20yZsgVyVHdlCJOF3NaACxHbP38TA+MGx3St9c5t2CxbGtunB4J9AF4Px2rSr1wyK9\
9KoXBR13vw9Fk9qhTX0ivZoanrvhLa5oiJO8cqR0lX7QtJ2c1a62V3PMtutaaoit+hxtXuC5\
ZUXJePSR6btQlt5g7PqPQ822g7F8D123pc4kaGXz7qYztJxDXCxJr7foKqxwy4rikI/NvINx\
bkArRTTnnMWy6YA8J39LfTweThKsqlt7Mz078NDSOPOGgtGTpeG8ZRBF+xKBjdSoNe8gE6uC\
ucOH98jE4+cv1JEjI555TFjYj4+0KdFlojzJGWp2wc1tCaYGSeO8dBfT0u3lpDY3tazzu4wn\
lF9wzy2nK+sTr/qEVdANoZ0ToBdD+MY4ewOHNnkXPBvKVXLSbEGfGVD0Nzr0Fs3HID3Y1Kqx\
mzJ6p1C1/R6Xneyw/q9YRDLahbnsI1u76XzMLPqsK0yvQDeQ4TMR41709sIssmEgs0XH1lcj\
7HLnUG6u2Xpy5vbOowIGqrR6cwF0TLGI5PF7pkbzIVYQU0sIaoNgul3LGAH2B1nREFYXUMia\
prCeAzggGxrC5gIK2dK0exs/AIRKdlIIuxkUspdSsU+rqXagqXaooXakqTiWS/a0E7zA6QIK\
OdMUznMAh+RCQ7hcQCFXmspr3ciuds/6gPsZFPIgpfJhwUIepRAeZ1DIk5Tue4oKfSfKZyNV\
pKU/J7J4Abx1EMV5mXSRDl6lMfU6jfBmBww4k7f6gLzTB+J9od/kA/uGj2mET2nkn7+zQ/JF\
H5Kv+pB804fkOyvwI43wM438V5sdkd/6iPzRR+SvPiL/WIH/aYRxGqMb/Oqe3d54+LWR1vr2\
knnnc467iD247eXBA3YYBAiFfierClXz/8jyL3Qh/zP8y+Y/1eN8jq+SKZAML/lIidjwZ8N4\
aLthvhxGUkGPo+p0eHKZ0sT5FsqJcQCy9UhHIvcJFIlIvANTPFWUTUhSiVdsNRnvwEQxm5uc\
ksjdv5evJfpOgI6c7juH8pnG2RKwlXaDYe9g8rMwYfML3A2SMWeBDopJJsmS5dUE2KttnmQa\
JZlMspvEpJioiEDFNpPUTbwqG3Zjhx2VCeJrIf60s2mI6blZMZVyAyYzI+1a2Y0AIqcbLUgR\
6iRbNtnp82GrImXW0YbcbczDgqQDWNdTenvtTAlT9iPHenluV+d3eed1/5MjMBrX2LgrK2ml\
FuoDOz036n/kaHbAeszR3jHoI4NWB3lusTfuVgkMUkLQaH0F6+pSCS11fXRwT421vs9s7axd\
nvtF7/eeIeq9s1aCLsLWdh+w7sXz3IYdEsSQ0LVsebmES/vXDU9k653W4MiNq8bMj5nLioCY\
edGgOT6tmYwqiOW1ugiEmew6iwjvvYb3SaeZJb7XNufOo9oH8FTneWGL+BLiclptpnhPwcui\
T+rzcF34+ycsL7p3AveuML9i9h13beylyg8CzEz5HppadqmmDxKrAquG9L3ztedRoWxEsAYt\
OM1Eu0G0gyTHkxf7cSkHJQRbA4xmlqHWkv1C0KhFhBq1z81Wq1CZoWic8TJ570WfSj5qsM+Q\
nl4k3H5+P+P3zlv9ltQrzv41qyiSwV/gOadyQBchsmwDGu/JI8tXflE8jqUVA0Zw0SKbdDC9\
c4FR+fak95SdF7uqpoRe9z6YRv+85YUzF4qJy6Q8GOVNwUn/ymyjNNbmcuVfXYeH2osLdCte\
ebmZRyUfQQZA1BSCLK4PWA/z1kBvDZm0t+i3or1LkMD6en95pGG0UOa8ZJXgS9TdEA1I2mZw\
1JOWWxDu0NEh4rM19H55rvueMBUZV1RjkmB3oxkXhAckpa5gzzxUDA2VLOrWFAXx+4gmfU17\
5o3v9H7EYdvGFuM+tDB3TA4ITjVUKduO/R4bXRAcPXZusWkN+t59sFz7Hyi0FkSdzrHXQVFq\
b8c9k9eLRjVlBbNvt4172CanYg/F3Rket1zCTc77UZ61Gq/Be9J8hrKrxbDZMEotf5o8zHDc\
/UJaEtdhgwHEcBEQKM+6NBWIewLmI1sHuWYAedZCw8U1hJfSWcld+2tv3jpCFc5FnosLWC0+\
DnAlnOXUXLoMXrmCVerNQkZHvRm8YtE12vG8+N/vOnPcu3vM1uOnzE3u3VP2ppmLZawm2NuO\
tPa7xwHFCgVKpox5PVrOmaDHrThk1tX864a2+/qhJd3nCFRQ+bfUKI4O+Wgk5byB3saMcUfV\
C8G137yMd16zRm3ZSq+UrDlk5ha3TiAj0b74prWO/vYG+RC+ronP1/McDtefBtY1XhZE0PIB\
wTe7CBTte2U6KPbYd5GffApQlDGssdfmxYGSlnHrQt7++KEwUg3ikkoQyKPixgUDB6Lozjv5\
vM5PBnllt+UzMnP6DStFsOfossbXOefWhQApACCNpkTYGAONIowDfndqDKRFuzn685nthZPe\
vEL7TIWkXAG2yxKBH90+yMzuRzWn3KMmyKGwZWnIErlJ9Vwt8OtR6+4TKad5y9+ViBtTzVG+\
tpv/xiLrcGKJRtYvCUlGeL4Dwy1jo1CSQe0X71EXK1YG44ztxTONjIslL8SwY0Cki0k0vsX/\
/xz7CxkAc9dEdJZhMy/JCGzD2FAGtUcag0tc2e2miJkp477V2qTKB+nFnDl/noxpXJ+yqVdO\
wNjbplmeiuburg9ii1Z1zwtG8QjcJAiVPSOV2mHzq1Qt7p2+YCcIKPmFusE5O+m8s+Wd8o3t\
qO1b1IZF8N0tx6RQnZ9Ux3gXijHlolixst6vhJV6ao0ZFzSprfAc3x0MLvxU0OsmXEVddMVK\
29CC6mPgPtXTUW7tVnZxwm0DTJwNOeVRV4axMSPlpgyv1Va1MQhQqWwUOb0s+gVLOecos4Nf\
eqlFW3fLQrlP86R4XRxrDHF0VIx6ArM5/sTWtObY6U2aosgxbN6FUa1iNTUpMThk1sUfJOC6\
s1SKo9D0g1NfiVmavyful/K7nZdDgutV1A26i7FR3r16bv3zz1cGw+ta17IX/+ripyutix3C\
xNmCxs7uiqKu9/Zjjn06tblXpJxlaLF5Od0d5W9QhQrs2u6UN0trQlCyEK2j9VYgCEIDrhQN\
c00rxg/FOfZ1N+nLV7RXDsYP+p0EzqKcuPujzuzEQsu2mFf4nYvf3Yp32rq/RYLetDLuOOTc\
0WXBtgoech7AHUxAxPBg81qWCsYlzTofRU5/MpuyNoegR6mCJO5ckrLOhWbG7xo/VGwGgpRb\
+Ch+TmlcuY6Qct/2x3gxzeDUU9u+ltexrjelJ0VRR9KXH/AqrbYxHa0vmQ/kBnE5EORBK1ZH\
mTSy7A8DJMgzzqDsu9ML5J3ufkuUNDCfN5UKAjBgw2I/QlS8MQ6o/ll9dTAdoM7HYtV4cNWE\
U4pOl5Y4SIzdMbNSjXFmsBV1uXXf7GaBZZslpFGFiIpokSzxWj4hjlGl4VKJDACo7ScxQf29\
kM8gHD3nUJkwkN2aW2TGttqwOrygJ7r9nYX2tYqy7Z3TQV5ocWzUI8l871y3LsQLoTgEO76B\
Upp69hy6VKRpZvpvgfQ2T06qgXjxh38eatREitX6bzKggIYmN4sAkA3a5oeJZDK3ahQrVJwa\
AD65cEGBkS/tKH9TtybiREEWCMcKD0HH0gELtjB+KNSk7bspmpr6eb0CscIiFyZpmXu8+gxw\
O7pJNbAK2h9q2c5dMHBaoi5DylbNGdweVVdN3Jm9u6YXXlmx4nYY2vIPfSkrE/vyv9gn/Z+j\
R3HKExaUhdV0Az77YWbQPhNfjw+F0vTteSMin+wIfxyPe0DEoI4uz6o2IXwsZC7sg8MicQ3o\
wys+NJYKVW72YiVQ5LKDVwrEg2jNVM6XdNjbsHlRDcAkD08o5iWtFB2dVoydRmmDRLalE+4t\
3gBbAPa7n7qXXXbTZTJXZKy5+1W0K7dgYEcIlu90ovC0C+5gxXiKtZisT14qDJ7f2ksyK59U\
r3QeHtBb24mPz7YDB3rgMTyUZ/fxM8h2i1Z21B8/VA5+9l7BKaOJZ15lWsyPv/z6CjU32ZKq\
+QFeyUywxYnUxUmcQfGc1Sp69oE2n6zFL8BXf5rc3cJMM6S97gagTT1bi7cmAV4MibkC4rz/\
icmmFtMlo5aN1Wp3uxsBfd4+9T42xmxvd79FV/hfuviBcrIaX092PrY5rle9FR4wTnDzrwj4\
7frD2d0KsMcdcADQ1Yu1LECg9Wj3yOS8OhrJdQBqXqsam17vmt2wjjjouHE/EO9sGPdqt23v\
j8rL6wid6ulagtNK5p1hjRkFtUxTIaZnIXk63Zb3P0t5MQ+3vxHIFrmgAdWwiDuA67tbVIF6\
wJ53z0uhyhsfH9bgF0kPT9v2hrT3HKIBgUXIYoxsVU+uryemiUiQEwh+BfxP//qLShlumR26\
I8OqjD+x3hHDj/IrEWmvyL6ioG/atfxe+5GzIqRgfaoayWOiTk+YixO15KDO6Os3XACDjboe\
ryXXOuEmTpDsc7czk+H04Kw1PNJazW32CAURHwBldqK0/nqYHtcrtLyyTYmoD8hbcnJUfa3U\
3FxWNus7uic3Qm1BzEecJW0MAz+W2CyN9FLIy+EpSy6CjkXsllZw1uBs1SxrQWM97/vnHu7m\
OtrkRl8AtBN3RDxI/fg7dZLLtDFYuCYYPMwXiO6ZIpwJ1GGydI9oUYYgnQQKDKoMTcwsjrfe\
Tcht6y18bLcpNfX41WE27447vLNzHuF+j15co5N7Py8vKUpTCoghHMEYKkM6y02lvX+9XiFg\
xBKMRNiwX69+LJb2Xa5WGqo7Rlk0cxsLVd0l2UXAW5jORg31sFMKYWXsDcRUKRDP8Q87OjiM\
dI1hNEt43netf8rOyfp+L58fq3holY9gxXwRJLY6gahgLQi4hS8w9LS+rFcJtdSCBrQLWsMs\
aDg/n8/P8/N+fcyoLepYr3W/CIUT7HsRQTtkduddbVfbo6Twt6fyJVPRrUGqRkWp3rdry65v\
sPYInyq1mPHrQDrqGJYI/LzA/QAzAXLnx+lu9uxHTEka9xgWgRvqEioskh+UWgD4nDvTAxaz\
3v9BqqmFuQwy1wSXye1Df1NXVF7G8bUFxUE4F9axG5fm+vFQJvP8iuYjrFveB6++AqmJTQJ0\
9GHjbPhzdSzkZGxokQzONVs0R0FCPJz1hJKbvDKsaj9hT0vp/gH5oiT8pAbWsBChwAbxHgDd\
59iJVZE3bAzPRN1RuG+MT7th+J3i6KFwVJvPvsGRDIZW4P2rVfiKjDVBM2Va+w6PgI0c5u3K\
O7MrWryPhXFFdBoAwi2JCaW9sZ3fTagQ4Tld6u4djwcWzeCdiYoeNbfalsRYo740afYQ1Rid\
Bp/E9mbcTemEjoWWXIU7I5nK5H/BEqmZnPMyhDV234BTLQKCe6nhU+frwQo1gNFWf+eQGN62\
aeF7BuzaN/94W2xlKd8t8KMA/3uoxymFt19OlCjYZeaMWbTKM9Yog9zDhptYMOzIQAoO7kn6\
nTao8CxjrRRgjKe7mKa+tzuufhAAZtgjA92THkulWvIzEi0++j1DvXMnupDUS8aVusWain+c\
CcvmR5orC+RcJs3wVahLYyEcqbvAS2e0QJ6BlU36R/IEd9Aol9q+M+UGvlo8EyRzISvqusNS\
7ePQ6cQzG1s725db4jNYNHAfF3KFG8wHqDwZDpWDsJ5qRLXR1ulFx85GhkypPubYaCiOQ5DR\
PQUiNpgk4fLJHenSMLMiswXsqW4Cpln1rFoHzpOoBbuZIixmVyhKajeqlFmp8zNAEsbEJz0g\
X0qlQuykZhf82pkhq2hWtCtYUdBODn6iPTBJT5Zk8IqFxqfBeFKjXk/sMeumhT8muOtq2Bgn\
dR4fj6RoOi0zI25kajAXlDZhUhS39jipk39h/69AfDPBLmOxhDj7Lg/WUTbOwJiJ3p7WtOpm\
ypARmhorQifINNm1CNS99GfDcLbD8sn8Fvlmvn7CmW65Pdmu6bKtuE0tn7NglIX1e/JAJP+G\
gB3At7cSOp92rl0lp0pp0xVb5YaQedwGgcJA1pT4cy24lS+jvzDw86YTfb2igJm5MysHmejW\
ZTGXpoAoLBLucUGEz/DwbjqOdzGAl5jy5VoCQws5zNYl4SVt030aZulYMgpDBPZd+kL0wV+w\
nob2LPRDQGEbdUoeFm4fEKio9c/ferVlpSO8Bx7OFZyHip1PIizvoqFe02kpmS17TvIOty42\
+Q0QaCnOpeLsPwwo+vixIeIeUjucUsKejVlez35qyuC0mm5pJJJLEVP2JAe/LTOwUUfKJkNy\
lEe3Kdth241ZNQmkVcAIh6DZJBzvQov5fn3JZA0phBWdNq5iTsm5N2D8gyve3V3X2o3zF3VY\
OqEBgTIADAbC69z7vOKJjGOzHRmUUwLU66iabtIbqR6SPOHCL+fCTfvpKcB/oG2p3wRKErEJ\
v1YOfu9iaKEMLXS3ptdH8fwN2Rdww9bZ7rFa2bwrzcyux3o+hPV6bJZpb71j7lLAdzge3VX7\
9uSCdz6f/FDb7+wzWnbbDSPj9R20+PybDUm/lVAsTuF0aycFQwJfPCUwcBvCGWEq6xoTIEOy\
b0bLta20+LYRYdyEceX7ypfezQKIy5OvJTAHCJy/WyOYaDVyPucMsHnZ0GCH75Cd//te1Bv2\
RkMykqYurBiNbuH3Xfuprirr4Dd453O6abAYGb5tw1d6wrBL8p1J1Sx9Lgw7yxqYn0FTrc0y\
59yLlV+4zIkLfZlPFRVnanHpTyrIlpn4lGkt269+JXnIWhEQWNvuVsrt531jr+8AHkVZfQU8\
8U/4AUZMuOj5iliigFrof/usmloYEI1f8erhJku75snYW7YmFmUcoC7UtG/KfJRuz6j0tWPa\
56J5QA0rJHwSIhNT4GWvez19HT2lia+Pz7/+MVEWlvjY6+9P85a0y9qWkTzQ7nF0wDXpQpw3\
K4xnfK2L08b5MrxdeI+DDfVDeV2JY0Fp6KH602tj2MbxxKM8oG+wTkE/dr8jyo4Sfs/IV6uf\
+IIXpH2Nca1+WCJV5qEv193bcUELLR4iFu83xUedKy9353tn+3o01dF2bNEQ3fK9Q5tCXrCi\
La+woCuvEeYrr+PiN2+i2V/eDJck580pyra8BV5ZIZbpe3kr5vJD3pqoGsnbcl/d+ndvR23b\
K41M4dKwaAwDaMA1gZGBoQWAcYE9mYkmQOnAjkaG41FkGkIP2BAIgKvUvzhpE5JbA6lze2iL\
5Nr+AwiDo2W4BStvK30dKy0JGNbzAY5akexsrV0xo5K8rY50LOTLvDyukIZNbRLKOCk18mD3\
WxmZGlsCMxNdGFYGNJnetUWyCPgo4BONEL4I9b8UeEBGYXuCdCd+DkctrqVLYXGSfE46kvAu\
+ltK5SRxQPnjUqyJXsSYs6VY6WPKfns9+IXjHhd5wQvGipgFdMwVEQ+A7a2AAS0clQwH7KHW\
SEGjhnklSVRghMtPy6gEtJRIKJeYkpQyQiequQunFOOU4BLdK1yp55olZS6npyPhMnvK7xIa\
pyNj+JctcQLXenBOCms46aMkenIx45WpXqxxVJQLz/vgpmAVa0fmDv6Pue9xVTBPfVxCUGfj\
1R8uVi8Zu9nRFqk/t0gR6wmWOlzuKRqk33HpO8qQ+nbGoEZLL/0Va156SJ+u+t86/os7ic49\
/7xoEqvL+2E8VOyCTuT/7j269Zy4jUtN+g4="
    ) format("woff2");
}
.JSLINT_,
.JSLINT_ address,
.JSLINT_ button,
.JSLINT_ cite,
.JSLINT_ dd,
.JSLINT_ dfn,
.JSLINT_ dl,
.JSLINT_ dt,
.JSLINT_ fieldset,
.JSLINT_ fieldset > div,
.JSLINT_ input,
.JSLINT_ label,
.JSLINT_ legend,
.JSLINT_ ol,
.JSLINT_ samp,
.JSLINT_ style,
.JSLINT_ textarea,
.JSLINT_ ul {
    border: 0;
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}
/* disable text inflation algorithm used on some smartphones and tablets */
.JSLINT_ {
    -ms-text-size-adjust: none;
    -webkit-text-size-adjust: none;
    text-size-adjust: none;
}
.JSLINT_REPORT_ div {
    box-sizing: border-box;
}
/*csslint ignore:end*/

/* css - jslint_report - font */
.JSLINT_,
.JSLINT_ fieldset legend,
.JSLINT_ .center {
    font-family: daley, sans-serif;
    font-size: 14px;
}
.JSLINT_ fieldset textarea,
.JSLINT_ #JSLINT_REPORT_FUNCTIONS dt,
.JSLINT_ #JSLINT_REPORT_WARNINGS samp {
    font-size: 12px;
}
.JSLINT_ fieldset textarea,
.JSLINT_ #JSLINT_REPORT_FUNCTIONS > div {
    font-family: monospace;
}
.JSLINT_ fieldset > div {
    font-family: sans-serif;
}
.JSLINT_ #JSLINT_REPORT_FUNCTIONS .level dfn {
    font-style: normal;
    font-weight: bold;
}
.JSLINT_ #JSLINT_REPORT_FUNCTIONS .level dt {
    font-style: italic;
}
.JSLINT_ #JSLINT_REPORT_TITLE {
    font-size: 32px;
}

/* css - jslint_report - general */
.JSLINT_ {
    background: antiquewhite;
}
.JSLINT_ fieldset {
    background: gainsboro;
    clear: both;
    margin: 16px 40px;
    width: auto;
}
.JSLINT_ fieldset address {
    float: right;
}
.JSLINT_ fieldset legend,
.JSLINT_ .center {
    text-align: center;
}
.JSLINT_ fieldset legend {
    background: darkslategray;
    color: white;
    padding: 4px 0;
    width: 100%;
}
.JSLINT_ fieldset textarea {
    padding: 4px;
    resize: none;
    white-space: pre;
    width: 100%;
}
.JSLINT_ fieldset textarea::selection {
    background: wheat;
}
.JSLINT_ fieldset > div {
    padding: 16px;
    width: 100%;
    word-wrap: break-word;
}
.JSLINT_ #JSLINT_REPORT_AUTOFIX > div {
    background: honeydew;
}
.JSLINT_ #JSLINT_REPORT_AUTOFIX.blocked > div {
    background: pink;
}
.JSLINT_ #JSLINT_REPORT_AUTOFIX.blocked > legend {
    background: #b44;
}
.JSLINT_ #JSLINT_REPORT_FUNCTIONS .level {
    background: cornsilk;
    padding: 8px 16px;
}
.JSLINT_ #JSLINT_REPORT_FUNCTIONS .level dd {
    line-height: 20px;
    padding-left: 120px;
}
.JSLINT_ #JSLINT_REPORT_FUNCTIONS .level dfn {
    display: block;
    line-height: 20px;
}
.JSLINT_ #JSLINT_REPORT_FUNCTIONS .level dl {
    position: relative
}
.JSLINT_ #JSLINT_REPORT_FUNCTIONS .level dt {
    line-height: 20px;
    position: absolute;
    text-align: right;
    width: 100px;
}
.JSLINT_ #JSLINT_REPORT_FUNCTIONS .level0 {
    background: white;
}
.JSLINT_ #JSLINT_REPORT_FUNCTIONS .level1 {
    /* yellow */
    background: #ffffe0;
    margin-left: 16px;
}
.JSLINT_ #JSLINT_REPORT_FUNCTIONS .level2 {
    /* green */
    background: #e0ffe0;
    margin-left: 32px;
}
.JSLINT_ #JSLINT_REPORT_FUNCTIONS .level3 {
    /* blue */
    background: #D0D0ff;
    margin-left: 48px;
}
.JSLINT_ #JSLINT_REPORT_FUNCTIONS .level4 {
    /* purple */
    background: #ffe0ff;
    margin-left: 64px;
}
.JSLINT_ #JSLINT_REPORT_FUNCTIONS .level5 {
    /* red */
    background: #ffe0e0;
    margin-left: 80px;
}
.JSLINT_ #JSLINT_REPORT_FUNCTIONS .level6 {
    /* orange */
    background: #ffe390;
    margin-left: 96px;
}
.JSLINT_ #JSLINT_REPORT_FUNCTIONS .level7 {
    /* gray */
    background: #e0e0e0;
    margin-left: 112px;
}
.JSLINT_ #JSLINT_REPORT_FUNCTIONS .level8 {
    margin-left: 128px;
}
.JSLINT_ #JSLINT_REPORT_FUNCTIONS .level9 {
    margin-left: 144px;
}
.JSLINT_ #JSLINT_REPORT_PROPERTIES {
    background: transparent;
}
.JSLINT_ #JSLINT_REPORT_PROPERTIES textarea {
    background: honeydew;
    height: 100px;
}
.JSLINT_ #JSLINT_REPORT_TITLE {
    color: darkslategray;
    padding-top: 16px;
}
.JSLINT_ #JSLINT_REPORT_WARNINGS cite {
    display: block;
    margin: 16px 0 4px 0;
    overflow-x: hidden;
    white-space: pre-line;
}
.JSLINT_ #JSLINT_REPORT_WARNINGS cite:nth-child(1) {
    margin-top: 0;
}
.JSLINT_ #JSLINT_REPORT_WARNINGS samp {
    background: lavenderblush;
    display: block;
    padding: 4px;
    white-space: pre-wrap;
}
.JSLINT_ #JSLINT_REPORT_WARNINGS > div {
    background: pink;
    max-height: 400px;
    overflow-y: auto;
}
.JSLINT_ #JSLINT_REPORT_WARNINGS > legend {
/* Google Lighthouse Accessibility - Background and foreground colors do not */
/* have a sufficient contrast ratio. */
    /* background: indianred; */
    background: #b44;
}
</style>
    `).trim() + "\n";

// Produce the Title.

    html += "<div class=\"center\" id=\"JSLINT_REPORT_TITLE\">\n";
    html += "JSLint Report\n";
    html += "</div>\n";

// PR-509 - Produce the Autofix Report.

    html += String(`
<fieldset
    class="
    ${(
        autofix_blocked
        ? "blocked"
        : ""
    )}
    "
    id="JSLINT_REPORT_AUTOFIX"
>
<legend>Report: Autofix</legend>
<div class="center">
    ${(
        autofix_blocked
        ? "Autofix blocked. Fix non-whitespace warnings below."
        : autofix
        ? "Autofix successful."
        : ""
    )}
</div>
</fieldset>
    `).trim() + "\n";

// Produce the HTML Error Report.
// <cite>
//     <address>LINE_NUMBER</address>
//     MESSAGE
// </cite>
// <samp>EVIDENCE</samp>

    html += "<fieldset id=\"JSLINT_REPORT_WARNINGS\">\n";
    html += "<legend>Report: Warnings (" + warnings.length + ")</legend>\n";
    html += "<div>\n";
    if (stop) {
        html += "<div class=\"center\">JSLint was unable to finish.</div>\n";
    }
    warnings.forEach(function ({
        column,
        line,
        line_source,
        message,
        stack_trace = ""
    }, ii) {
        html += (
            "<cite>" +
            address(line, column) +
            htmlEscape((ii + 1) + ". " + message) +
            "</cite>" +
            "<samp>" +
            htmlEscape(line_source.slice(0, 400) + "\n" + stack_trace) +
            "</samp>\n"
        );
    });
    if (warnings.length === 0) {
        html += "<div class=\"center\">There are no warnings.</div>\n";
    }
    html += "</div>\n";
    html += "</fieldset>\n";

// Produce the /*property*/ directive.

    html += "<fieldset id=\"JSLINT_REPORT_PROPERTIES\">\n";
    html += (
        "<legend>Report: Properties (" +
        Object.keys(property).length +
        ")</legend>\n"
    );
    html += "<label>\n";
    html += "<textarea readonly>";
    html += "/*property";
    Object.keys(property).sort().forEach(function (key, ii) {
        if (ii !== 0) {
            html += ",";
            length_80 += 2;
        }
        if (length_80 + key.length >= 80) {
            length_80 = 4;
            html += "\n   ";
        }
        html += " " + key;
        length_80 += key.length;
    });
    html += "\n*/\n";
    html += "</textarea>\n";
    html += "</label>\n";
    html += "</fieldset>\n";

// Produce the HTML Function Report.
// <div class=LEVEL>
//     <address>LINE_NUMBER</address>
//     <dfn>FUNCTION_NAME_AND_SIGNATURE</dfn>
//     <dl>
//         <dt>DETAIL</dt>
//         <dd>NAMES</dd>
//     </dl>
// </div>

// A function's name is a best guess, since most functions have none in the
// source. A wrong name in an odd case goes in the CHANGELOG Todo list, and is
// fixed only when a user reports it [owner 2026-10-22].

    html += "<fieldset id=\"JSLINT_REPORT_FUNCTIONS\">\n";
    html += "<legend>Report: Functions (" + functions.length + ")</legend>\n";
    html += "<div>\n";
    if (json) {

// Bugfix - Fix website crashing when linting pure json-object.
// return (

        html += (
            warnings.length === 0
            ? "<div class=\"center\">JSON: good.</div>\n"
            : "<div class=\"center\">JSON: bad.</div>\n"
        );
    } else if (functions.length === 0) {
        html += "<div class=\"center\">There are no functions.</div>\n";
    }
    exports = Object.keys(exports).sort();
    froms.sort();
    global = Object.keys(global.context).sort();
    module = (
        module
        ? "module"
        : "global"
    );
    if (global.length + froms.length + exports.length > 0) {
        if (functions.length === 0) {
            html += "<br>\n";
        }
        html += "<div class=\"level level0\">\n";
        html += detail(module, global);
        html += detail("import from", froms);
        html += detail("export", exports);
        html += "</div>\n";
    }
    functions.forEach(function (the_function) {
        const {
            context_report = [],
            from,
            id,
            level,
            line,
            name,
            signature
        } = the_function;

// PR-516 - Bugfix - <context_report> mixes own and outer names, so each row
// checks <scope_function>.

        function id_list(filter) {
            return Array.from(
                new Set(context_report.filter(filter).map(function ({id}) {
                    return id;
                }))
            ).sort();
        }
        function is_own({scope_function}) {
            return scope_function === the_function;
        }
        function role_list(role) {
            return id_list(function (entry) {
                return is_own(entry) && entry.role === role;
            });
        }
        html += (
            "<div class=\"level level" + htmlEscape(level) + "\">" +
            address(line, from + 1) +
            "<dfn>" +
            (
                id === "=>"
                ? (
                    "\u00ab" + htmlEscape(name) + "\u00bb" +
                    htmlEscape(signature) +
                    " =>"
                )
                : (
                    typeof name === "string"
                    ? "\u00ab" + htmlEscape(name) + "\u00bb"
                    : htmlEscape(name.id)
                ) + htmlEscape(signature)
            ) +
            "</dfn>"
        );
        html += detail("parameter", role_list("parameter"));
        html += detail("variable", role_list("variable"));
        html += detail("exception", role_list("exception"));
        html += detail("closure", id_list(function (entry) {
            return is_own(entry) && entry.closure === true;
        }));
        html += detail("outer", id_list(function (entry) {
            return !is_own(entry) && entry.scope_declared.id !== "(global)";
        }));
        html += detail(module, id_list(function (entry) {
            return !is_own(entry) && entry.scope_declared.id === "(global)";
        }));
        html += detail("label", role_list("label"));
        html += "</div>\n";
    });
    html += "</div>\n";
    html += "</fieldset>\n";
    return html;
}

async function jstestDescribe(description, testFunction) {

// This function will collect test-group <testFunction>'s tests with given
// <description>, then run them.

    const describe = {
        description,
        itList: []
    };
    const describePrv = jstestDescribePrv;
    const recordBody = {
        describe: description,
        description: "jstestDescribe body",
        status: "pending"
    };
    let message;
    let result;

// Record <description> before the first await, since describes then
// interleave and finish out of source order.

    jstestDescribePrv = description;

// Init jstestTimeStart.

    if (jstestTimeStart === undefined) {
        jstestTimeStart = Date.now();
        process.on("exit", jstestOnExit);
    }

// PR-517 - Collect, then run. Record the body as pending, then await it, so a
// body that hangs before registering fails at exit instead of passing with 0
// tests. A body that throws crashes node as an unhandled rejection, leaving its
// record pending. A body that settles clean leaves no record.

    jstestItRecordList.push(recordBody);
    await jstestDescribeRun(describe, testFunction);
    jstestItRecordList.splice(jstestItRecordList.indexOf(recordBody), 1);

// PR-517 - Assert this describe's tests, then this describe, are in ASCII
// order. Record them before any test runs, so a hung sibling cannot hide them
// at exit.

    result = [
        jstestOrderCheck(describe.itList.map(function (record) {
            return record.description;
        })),
        jstestOrderCheck([describePrv, description])
    ].filter(Boolean).map(function ([err, descriptionIt]) {
        return {
            describe: description,
            description: descriptionIt,
            err,
            status: "failed"
        };
    });
    jstestItRecordList.push(...result);
    await Promise.all(describe.itList.map(async function (record) {
        try {
            await record.testFunction();
            record.status = "passed";
        } catch (err) {
            record.err = err;
            record.status = "failed";
        }
    }));
    result.unshift(...describe.itList);

// PR-517 - Print nothing for a describe whose tests the filter all skipped.

    if (result.length === 0) {
        return;
    }

// Print test results.

    message = (
        "\n  " + (Date.now() - jstestTimeStart) + "ms" +
        " - test describe - " + description + "\n" +
        result.map(function (record) {
            jstestItCount += 1;
            record.printed = true;
            return (
                (record.status === "passed")
                ? (
                    "    \u001b[32m\u2714 " + jstestItCount + ". test it - " +
                    record.description + "\u001b[39m"
                )
                : (
                    "    \u001b[31m\u2718 " + jstestItCount + ". test it - " +
                    record.description + "\n" +
                    jstestErrText(record.err) + "\u001b[39m"
                )
            );
        }).join("\n")
    );
    console.error(message);
}

function jstestDescribeRun(describe, testFunction) {

// This function will run describe-body <testFunction> with <describe> current
// only while it runs synchronously, so <jstestIt> registers there alone and a
// call after an await throws.

    jstestDescribeNow = describe;
    try {
        return testFunction();
    } finally {
        jstestDescribeNow = undefined;
    }
}

function jstestErrText(err) {

// This function will return the stack of thrown <err>, else <err> as text,
// for any thrown value, even a falsy one or a null-prototype object.

    try {
        return String(err?.stack ?? err);
    } catch (ignore) {
        return "[" + typeof err + "]";
    }
}

function jstestIt(description, testFunction) {

// This function will register test-case <testFunction> with given
// <description> in the current describe, to run once its body settles.

    const describe = jstestDescribeNow;

// PR-517 - Throw outside a describe body's synchronous part, since no describe
// would run or report this test.

    if (!describe) {
        throw new Error(
            "jstestIt " + JSON.stringify(description) +
            " called outside a jstestDescribe body, or after an await"
        );
    }

// PR-517 - Run only a test whose "<describe> - <it>" matches opt-in regexp
// npm_config_mode_test_filter, e.g.
// npm_config_mode_test_filter="jstestXxx.*pending" npm test
// Prefer the env form, since npm 11 warns the flag form --mode-test-filter
// stops working in npm 12.

    if (!new RegExp(
        process.env.npm_config_mode_test_filter || ""
    ).test(describe.description + " - " + description)) {
        return;
    }

// PR-517 - Record this test as pending from registration, so <jstestReport>
// sees it even if its describe never runs or prints.

    jstestItRecordList.push({
        describe: describe.description,
        description,
        status: "pending",
        testFunction
    });
    describe.itList.push(jstestItRecordList.at(-1));
}

function jstestOnExit(exitCode) {

// This function will on process-exit, print test-report
// and exit with non-zero exit-code if any test failed.

    const report = jstestReport();
    console.error(report.text);
    process.exitCode = exitCode || report.exitCode;
}

function jstestOrderCheck(descriptionList) {

// This function will return a failed result for the first description in
// <descriptionList> not strictly after the one before it, else undefined.
// Strict means a duplicate fails too, as two identical lines cannot be told
// apart in the output. Not '>=', which is false for a non-string name such as
// undefined, so that name would pass.

    for (const [ii, description] of descriptionList.entries()) {
        if (ii > 0 && !(descriptionList[ii - 1] < description)) {
            const now = JSON.stringify(description);
            const prv = JSON.stringify(descriptionList[ii - 1]);
            return [
                new Error(
                    (prv === now)
                    ? `duplicate description ${now}`
                    : `${now} must sort before ${prv}`
                ),
                "jstestDescribe and jstestIt descriptions in ASCII order"
            ];
        }
    }
}

function jstestReport() {

// This function will return the test-report <text> and its <exitCode>,
// without side effects.

// PR-517 - List and count as failed each test its describe never printed: one
// still pending, e.g. hung until a watchdog ended the process, or one that
// failed while a sibling hung, whose error was otherwise never shown.

    const countFailed = jstestItRecordList.filter(function ({status}) {
        return status !== "passed";
    }).length;
    const filter = process.env.npm_config_mode_test_filter;

// PR-517 - Fail a run whose filter matched no test, so a stray or mistyped
// filter, e.g. a mode_test_filter line left in .npmrc, cannot skip the whole
// suite and pass green.

    const filterEmpty = Boolean(filter) && jstestItRecordList.length === 0;
    const unprintedList = jstestItRecordList.filter(function (record) {
        return !record.printed && record.status !== "passed";
    });
    return {

// PR-517 - Exit 1, not the failed count, since an exit status keeps only 8
// bits, so 256 failed tests would exit 0.

        exitCode: Number(countFailed > 0 || filterEmpty),
        text: (
            (countFailed > 0 || filterEmpty)
            ? "\n\u001b[31m"
            : "\n\u001b[32m"
        ) +
        unprintedList.map(function ({
            describe,
            description,
            err,
            status
        }, ii) {
            return (
                "  \u2718 " + (jstestItCount + ii + 1) + ". test it " + status +
                " - " + describe + " - " + description + "\n" + (
                    (status === "pending")
                    ? ""
                    : jstestErrText(err) + "\n"
                )
            );
        }).join("") + (
            filterEmpty
            ? (
                "  \u2718 no test matched npm_config_mode_test_filter=" +
                JSON.stringify(filter) + "\n"
            )
            : ""
        ) +
        "  tests total  - " + jstestItRecordList.length + "\n" +
        "  tests failed - " + countFailed + "\n" +
        "\n" +
        "  time finished - " +
        Number(Date.now() - jstestTimeStart).toLocaleString() +
        " ms\n" +
        "\u001b[39m"
    };
}

async function moduleFsInit() {

// This function will import nodejs builtin-modules if they have not yet been
// imported.

// State 3 - Modules already imported.

    if (moduleFs !== undefined) {
        return;
    }

// State 2 - Wait while modules are importing.

    if (moduleFsInitResolveList !== undefined) {
        return new Promise(function (resolve) {
            moduleFsInitResolveList.push(resolve);
        });
    }

// State 1 - Start importing modules.

    moduleFsInitResolveList = [];
    [
        moduleChildProcess,
        moduleFs,
        modulePath,
        moduleUrl
    ] = await Promise.all([
        import("child_process"),
        import("fs"),
        import("path"),
        import("url")
    ]);
    while (moduleFsInitResolveList.length > 0) {
        moduleFsInitResolveList.shift()();
    }
}

function noop(value) {

// This function will do nothing except return <value>.

    return value;
}

function objectDeepCopyWithKeysSorted(obj) {

// This function will recursively deep-copy <obj> with keys sorted.

    let sorted;
    if (typeof obj !== "object" || !obj) {
        return obj;
    }

// Recursively deep-copy list with child-keys sorted.

    if (Array.isArray(obj)) {
        return obj.map(objectDeepCopyWithKeysSorted);
    }

// Recursively deep-copy obj with keys sorted.

    sorted = Object.create(null);
    Object.keys(obj).sort().forEach(function (key) {
        sorted[key] = objectDeepCopyWithKeysSorted(obj[key]);
    });
    return sorted;
}

function object_assign_from_list(dict, list, value) {

// Assign each property-name from <list> to <dict>.

    list.forEach(function (key) {
        dict[key] = value;
    });
    return dict;
}

function v8CoverageListMerge(processCovs) {

// This function is derived from MIT Licensed v8-coverage at
// https://github.com/demurgos/v8-coverage/tree/master/ts
// https://github.com/demurgos/v8-coverage/blob/master/ts/LICENSE.md
//
// Merges a list of v8 process coverages.
// The result is normalized.
// The input values may be mutated, it is not safe to use them after passing
// them to this function.
// The computation is synchronous.
// @param processCovs Process coverages to merge.
// @return Merged process coverage.

    let resultMerged = [];      // List of merged scripts from processCovs.
    let urlToScriptDict = new Map();    // Map scriptCov.url to scriptCovs.

    function compareRangeList(aa, bb) {

// Compares two range coverages.
// The ranges are first ordered by ascending `startOffset` and then by
// descending `endOffset`.
// This corresponds to a pre-order tree traversal.

        if (aa.startOffset !== bb.startOffset) {
            return aa.startOffset - bb.startOffset;
        }
        return bb.endOffset - aa.endOffset;
    }

    function dictKeyValueAppend(dict, key, value) {

// This function will append <value> to list <dict>[<key>].

        let list = dict.get(key);
        if (list === undefined) {
            list = [];
            dict.set(key, list);
        }
        list.push(value);
    }

    function mergeTreeList(parentTrees) {

// This function will return RangeTree object with <parentTrees> merged into
// property-children.
// @precondition Same `start` and `end` for all the parentTrees

        if (parentTrees.length <= 1) {
            return parentTrees[0];
        }

// new RangeTree().

        return {

// Merge parentTrees into property-children.

            children: mergeTreeListToChildren(parentTrees),
            delta: parentTrees.reduce(function (aa, bb) {
                return aa + bb.delta;
            }, 0),
            end: parentTrees[0].end,
            start: parentTrees[0].start
        };
    }

    function mergeTreeListToChildren(parentTrees) {

// This function will return <resultChildren> with <parentTrees> merged.

        let openRange;
        let parentToChildDict = new Map();      // Map parent to child.
        let queueList;
        let queueListIi = 0;
        let queueOffset;
        let queueTrees;
        let resultChildren = [];
        let startToTreeDict = new Map();        // Map tree.start to tree.
        function nextXxx() {

// Increment nextOffset, nextTrees.

            let [
                nextOffset, nextTrees
            ] = queueList[queueListIi] || [];
            let openRangeEnd;
            if (queueTrees === undefined) {
                queueListIi += 1;

// Increment nextOffset, nextTrees.

            } else if (nextOffset === undefined || nextOffset > queueOffset) {
                nextOffset = queueOffset;
                nextTrees = queueTrees;
                queueTrees = undefined;

// Concat queueTrees to nextTrees.

            } else {
                if (nextOffset === queueOffset) {
                    queueTrees.forEach(function (tree) {
                        nextTrees.push(tree);
                    });
                    queueTrees = undefined;
                }
                queueListIi += 1;
            }

// Reached end of queueList.

            if (nextOffset === undefined) {
                if (openRange !== undefined) {

// Append nested-children from parentToChildDict (within openRange) to
// resultChildren.

                    resultAppendNextChild();
                }
                return true;
            }
            if (openRange !== undefined && openRange.end <= nextOffset) {

// Append nested-children from parentToChildDict (within openRange) to
// resultChildren.

                resultAppendNextChild();
                openRange = undefined;
            }
            if (openRange === undefined) {
                openRangeEnd = nextOffset + 1;
                nextTrees.forEach(function ({
                    parentIi,
                    tree
                }) {
                    openRangeEnd = Math.max(openRangeEnd, tree.end);

// Append children from nextTrees to parentToChildDict.

                    dictKeyValueAppend(parentToChildDict, parentIi, tree);
                });
                queueOffset = openRangeEnd;
                openRange = {
                    end: openRangeEnd,
                    start: nextOffset
                };
            } else {
                nextTrees.forEach(function ({
                    parentIi,
                    tree
                }) {
                    let right;
                    if (tree.end > openRange.end) {
                        right = treeSplit(tree, openRange.end);
                        if (queueTrees === undefined) {
                            queueTrees = [];
                        }

// new RangeTreeWithParent().

                        queueTrees.push({
                            parentIi,
                            tree: right
                        });
                    }

// Append children from nextTrees to parentToChildDict.

                    dictKeyValueAppend(parentToChildDict, parentIi, tree);
                });
            }
        }
        function resultAppendNextChild() {

// This function will append next child to <resultChildren>.

            let treesMatching = [];
            parentToChildDict.forEach(function (nested) {
                if (
                    nested.length === 1 &&
                    nested[0].start === openRange.start &&
                    nested[0].end === openRange.end
                ) {
                    treesMatching.push(nested[0]);
                } else {

// new rangeTreeCreate().

                    treesMatching.push({
                        children: nested,
                        delta: 0,
                        end: openRange.end,
                        start: openRange.start
                    });
                }
            });
            parentToChildDict.clear();

// Recurse mergeTreeList.

            resultChildren.push(mergeTreeList(treesMatching));
        }
        function treeSplit(tree, offset) {

// This function will split <tree> along <offset> and return the right-side.
// @precondition `tree.start < offset && offset < tree.end`
// @return RangeTree Right part

            let child;
            let ii = 0;
            let leftChildLen = tree.children.length;
            let mid;
            let resultTree;
            let rightChildren;

// TODO(perf): Binary search (check overhead) //jslint-ignore-line

            while (ii < tree.children.length) {
                child = tree.children[ii];
                if (child.start < offset && offset < child.end) {

// Recurse treeSplit.

                    mid = treeSplit(child, offset);
                    leftChildLen = ii + 1;
                    break;
                }
                if (child.start >= offset) {
                    leftChildLen = ii;
                    break;
                }
                ii += 1;
            }
            rightChildren = tree.children.splice(
                leftChildLen,
                tree.children.length - leftChildLen
            );
            if (mid !== undefined) {
                rightChildren.unshift(mid);
            }

// new rangeTreeCreate().

            resultTree = {
                children: rightChildren,
                delta: tree.delta,
                end: tree.end,
                start: offset
            };
            tree.end = offset;
            return resultTree;
        }

// Init startToTreeDict.

        parentTrees.forEach(function (parentTree, parentIi) {
            parentTree.children.forEach(function (child) {

// Append child with child.start to startToTreeDict.

                dictKeyValueAppend(startToTreeDict, child.start, {
                    parentIi,
                    tree: child
                });
            });
        });

// init queueList.

        queueList = Array.from(startToTreeDict).map(function ([
            startOffset, trees
        ]) {

// new StartEvent().

            return [
                startOffset, trees
            ];
        }).sort(function (aa, bb) {
            return aa[0] - bb[0];
        });
        while (true) {
            if (nextXxx()) {
                break;
            }
        }
        return resultChildren;
    }

    function sortFunc(funcCov) {

// This function will normalize-and-sort <funcCov>.ranges.
// Sorts the ranges (pre-order sort).
// TODO: Tree-based normalization of the ranges. //jslint-ignore-line
// @param funcCov Function coverage to normalize.

        funcCov.ranges = treeToRanges(treeFromSortedRanges(
            funcCov.ranges.sort(compareRangeList)
        ));
        return funcCov;
    }

    function sortScript(scriptCov) {

// This function will normalize-and-sort <scriptCov>.functions.

// Normalize-and-sort functions[xxx].ranges.

        scriptCov.functions.forEach(function (funcCov) {
            sortFunc(funcCov);
        });

// Sort functions by root range (pre-order sort).

        scriptCov.functions.sort(function (aa, bb) {
            return compareRangeList(aa.ranges[0], bb.ranges[0]);
        });
        return scriptCov;
    }

    function treeFromSortedRanges(ranges) {

// @precondition `ranges` are well-formed and pre-order sorted

        let root;
        let stack = [];   // Stack of parent trees and parent counts.
        ranges.forEach(function (range) {

// new rangeTreeCreate().

            let node = {
                children: [],
                delta: range.count,
                end: range.endOffset,
                start: range.startOffset
            };
            let parent;
            let parentCount;
            if (root === undefined) {
                root = node;
                stack.push([
                    node, range.count
                ]);
                return;
            }
            while (true) {
                [
                    parent, parentCount
                ] = stack[stack.length - 1];

// assert: `top !== undefined` (the ranges are sorted)

                if (range.startOffset < parent.end) {
                    break;
                }
                stack.pop();
            }
            node.delta -= parentCount;
            parent.children.push(node);
            stack.push([
                node, range.count
            ]);
        });
        return root;
    }

    function treeToRanges(tree) {

// Get the range coverages corresponding to the tree.
// The ranges are pre-order sorted.

        let count;
        let cur;
        let ii;
        let parentCount;
        let ranges = [];
        let stack = [           // Stack of parent trees and counts.
            [
                tree, 0
            ]
        ];
        function normalizeRange(tree) {

// @internal

            let children = [];
            let curEnd;
            let head;
            let tail = [];
            function endChain() {
                if (tail.length !== 0) {
                    head.end = tail[tail.length - 1].end;
                    tail.forEach(function (tailTree) {
                        tailTree.children.forEach(function (subChild) {
                            subChild.delta += tailTree.delta - head.delta;
                            head.children.push(subChild);
                        });
                    });
                    tail.length = 0;
                }

// Recurse normalizeRange.

                normalizeRange(head);
                children.push(head);
            }
            tree.children.forEach(function (child) {
                if (head === undefined) {
                    head = child;
                } else if (
                    child.delta === head.delta && child.start === curEnd
                ) {
                    tail.push(child);
                } else {
                    endChain();
                    head = child;
                }
                curEnd = child.end;
            });
            if (head !== undefined) {
                endChain();
            }
            if (children.length === 1) {
                if (
                    children[0].start === tree.start &&
                    children[0].end === tree.end
                ) {
                    tree.delta += children[0].delta;
                    tree.children = children[0].children;

// `.lazyCount` is zero for both (both are after normalization)

                    return;
                }
            }
            tree.children = children;
        }
        normalizeRange(tree);
        while (stack.length > 0) {
            [
                cur, parentCount
            ] = stack.pop();
            count = parentCount + cur.delta;
            ranges.push({
                count,
                endOffset: cur.end,
                startOffset: cur.start
            });
            ii = cur.children.length - 1;
            while (ii >= 0) {
                stack.push([
                    cur.children[ii], count
                ]);
                ii -= 1;
            }
        }
        return ranges;
    }

    if (processCovs.length === 0) {
        return {
            result: []
        };
    }

// Init urlToScriptDict.

    processCovs.forEach(function ({
        result
    }) {
        result.forEach(function (scriptCov) {
            dictKeyValueAppend(urlToScriptDict, scriptCov.url, scriptCov);
        });
    });
    urlToScriptDict.forEach(function (scriptCovs) {

// assert: `scriptCovs.length > 0`

// function mergeScriptList(scriptCovs) {
// Merges a list of matching script coverages.
// Scripts are matching if they have the same `url`.
// The result is normalized.
// The input values may be mutated, it is not safe to use them after passing
// them to this function.
// The computation is synchronous.
// @param scriptCovs Process coverages to merge.
// @return Merged script coverage, or `undefined` if the input list was empty.

        let functions = [];

// Map funcCovRoot.startOffset:funcCovRoot.endOffset to funcCov.

        let rangeToFuncDict = new Map();

// PR-510 - deadcode-confirmed - Every list in <urlToScriptDict> has at least
// one element. <dictKeyValueAppend> is the only writer and pushes in the same
// call that creates the list, and nothing pops, splices or filters it.
//
// deadcode-revive - Restore <mergeScriptList>, whose signature is commented
// out above. It took its list from any caller, which is why it needed this
// guard. Adding a second writer or a filter to the map would also do it.
//
// if (scriptCovs.length === 0) {
//     return undefined;
// }

        if (scriptCovs.length === 1) {
            resultMerged.push(sortScript(scriptCovs[0]));
            return;
        }

// Init rangeToFuncDict.
// Map funcCovRoot.startOffset:funcCovRoot.endOffset to funcCov.

        scriptCovs.forEach(function ({
            functions
        }) {
            functions.forEach(function (funcCov) {
                dictKeyValueAppend(
                    rangeToFuncDict,

// This string can be used to match function with same root range.
// The string is derived from the start and end offsets of the root range of
// the function.
// This assumes that `ranges` is non-empty (true for valid function coverages).

                    (
                        funcCov.ranges[0].startOffset +
                        ";" + funcCov.ranges[0].endOffset
                    ),
                    funcCov
                );
            });
        });
        rangeToFuncDict.forEach(function (funcCovs) {

// assert: `funcCovs.length > 0`

// function mergeFuncList(funcCovs) {
// Merges a list of matching function coverages.
// Functions are matching if their root ranges have the same span.
// The result is normalized.
// The input values may be mutated, it is not safe to use them after passing
// them to this function.
// The computation is synchronous.
// @param funcCovs Function coverages to merge.
// @return Merged function coverage, or `undefined` if the input list was empty.

            let count = 0;
            let isBlockCoverage;
            let merged;
            let ranges;
            let trees = [];

// PR-510 - deadcode-confirmed - Same as <scriptCovs> above, but with
// <rangeToFuncDict>. <dictKeyValueAppend> is its only writer and pushes as it
// creates each list.
//
// deadcode-revive - Restore <mergeFuncList>, commented out above, or give the
// map a second writer.
//
// if (funcCovs.length === 0) {
//     return undefined;
// }

            if (funcCovs.length === 1) {
                functions.push(sortFunc(funcCovs[0]));
                return;
            }

// assert: `funcCovs[0].ranges.length > 0`

            funcCovs.forEach(function (funcCov) {

// assert: `funcCov.ranges.length > 0`
// assert: `funcCov.ranges` is sorted

                count += (
                    funcCov.count !== undefined
                    ? funcCov.count
                    : funcCov.ranges[0].count
                );
                if (funcCov.isBlockCoverage) {
                    trees.push(treeFromSortedRanges(funcCov.ranges));
                }
            });
            if (trees.length > 0) {
                isBlockCoverage = true;
                ranges = treeToRanges(mergeTreeList(trees));
            } else {
                isBlockCoverage = false;
                ranges = [
                    {
                        count,
                        endOffset: funcCovs[0].ranges[0].endOffset,
                        startOffset: funcCovs[0].ranges[0].startOffset
                    }
                ];
            }
            merged = {
                functionName: funcCovs[0].functionName,
                isBlockCoverage,
                ranges
            };
            if (count !== ranges[0].count) {
                merged.count = count;
            }

// assert: `merged` is normalized

            functions.push(merged);
        });
        resultMerged.push(sortScript({
            functions,
            scriptId: scriptCovs[0].scriptId,
            url: scriptCovs[0].url
        }));
    });

// Sorts the scripts alphabetically by `url`.
// Reassigns script ids: the script at index `0` receives `"0"`, the script at
// index `1` receives `"1"` etc.

    Object.entries(resultMerged.sort(function (aa, bb) {
        return (
            aa.url > bb.url
            ? 1
            : -1
        );
    })).forEach(function ([
        scriptId, scriptCov
    ]) {
        scriptCov.scriptId = scriptId.toString(10);
    });
    return {
        result: resultMerged
    };
}

async function v8CoverageReportCreate({
    consoleError,
    coverageDir,
    processArgv = []
}) {

// This function will create html-coverage-reports directly from
// v8-coverage-files in <coverageDir>.
// 1. Spawn node.js program <processArgv> with NODE_V8_COVERAGE.
// 2. Merge JSON v8-coverage-files in <coverageDir>.
// 3. Create html-coverage-reports in <coverageDir>.

    let cwd;
    let excludeList = [];
    let exitCode = 0;
    let fileDict;
    let includeList = [];
    let modeIncludeNodeModules;
    let processArgElem;
    let promiseList = [];
    let v8CoverageObj;

    function htmlRender({
        fileList,
        lineList,
        modeIndex,
        pathname
    }) {
        let html;
        let padLines;
        let padPathname;
        let txt;
        let txtBorder;
        html = "";
        html += String(`
<!DOCTYPE html>
<html lang="en">
<head>
<title>V8 Coverage Report</title>
<style>
/* jslint utility2:true */
/*csslint ignore:start*/
.coverage,
.coverage a,
.coverage div,
.coverage pre,
.coverage span,
.coverage table,
.coverage tbody,
.coverage td,
.coverage th,
.coverage thead,
.coverage tr {
    box-sizing: border-box;
    font-family: monospace;
}
/*csslint ignore:end*/

/* css - coverage_report - general */
body {
    margin: 0;
}
.coverage pre {
    margin: 5px 0;
}
.coverage table {
    border-collapse: collapse;
}
.coverage td,
.coverage th {
    border: 1px solid #777;
    line-height: 20px;
    margin: 0;
    padding: 5px 10px;
}
.coverage td span {
    display: inline-block;
    width: 100%;
}
.coverage .content {
    padding: 0 5px;
}
.coverage .content a {
    text-decoration: none;
}
.coverage .count {
    margin: 0 5px;
    padding: 0 5px;
}
.coverage .footer,
.coverage .header {
    padding: 20px;
}
.coverage .footer {
    text-align: center;
}
.coverage .percentbar {
    height: 12px;
    margin: 2px 0;
    min-width: 200px;
    position: relative;
    width: 100%;
}
.coverage .percentbar div {
    height: 100%;
    position: absolute;
}
.coverage .title {
    font-size: large;
    font-weight: bold;
    margin-bottom: 10px;
}

/* css - coverage_report - color */
.coverage td,
.coverage th {
    background: #fff;
}
.coverage .count,
.coverage .coverageHigh {
    background: #9d9;
}
.coverage .count {
    color: #333;
}
.coverage .coverageIgnore {
    background: #ccc;
}
.coverage .coverageLow,
.coverage .ignore {
    background: #ccc;
}
.coverage .uncovered {
    background: #ebb;
}
.coverage .coverageMedium {
    background: #fd7;
}
.coverage .footer,
.coverage .header,
.coverage .lineno {
    background: #ddd;
}
.coverage .percentbar {
    background: #999;
}
.coverage .percentbar div {
    background: #666;
}

/* css - coverage_report - important */
.coverage pre:hover span,
.coverage tr:hover td {
    background: #7d7;
}
.coverage pre:hover span.ignore,
.coverage tr:hover td.coverageIgnore {
    background: #ccc;
}
.coverage pre:hover span.uncovered,
.coverage tr:hover td.coverageLow {
    background: #f99;
}
</style>
</head>
<body class="coverage">
<!-- header start -->
<div class="header">
<div class="title">V8 Coverage Report</div>
<table>
<thead>
    <tr>
    <th>Files covered</th>
    <th>Lines</th>
    <th>Remaining</th>
    </tr>
</thead>
<tbody>
        `).trim() + "\n";
        if (modeIndex) {
            padLines = String("(ignore) 100.00 %").length;
            padPathname = 32;
            fileList.unshift({
                linesCovered: 0,
                linesTotal: 0,
                modeCoverageIgnoreFile: "",
                pathname: "./"
            });
            fileList.slice(1).forEach(function ({
                linesCovered,
                linesTotal,
                modeCoverageIgnoreFile,
                pathname
            }) {
                if (!modeCoverageIgnoreFile) {
                    fileList[0].linesCovered += linesCovered;
                    fileList[0].linesTotal += linesTotal;
                }
                padPathname = Math.max(padPathname, pathname.length + 2);
                padLines = Math.max(
                    padLines,
                    String(linesCovered + " / " + linesTotal).length
                );
            });
        }
        txtBorder = (
            "+" + "-".repeat(padPathname + 2) + "+" +
            "-".repeat(padLines + 2) + "+" +
            "-".repeat(padLines + 2) + "+\n"
        );
        txt = "";
        txt += "V8 Coverage Report\n";
        txt += txtBorder;
        txt += (
            "| " + String("Files covered").padEnd(padPathname, " ") + " | " +
            String("Lines").padStart(padLines, " ") + " | " +
            String("Remaining").padStart(padLines, " ") + " |\n"
        );
        txt += txtBorder;
        fileList.forEach(function ({
            linesCovered,
            linesTotal,
            modeCoverageIgnoreFile,
            pathname
        }, ii) {
            let coverageLevel;
            let coveragePct;
            let fill;
            let str1;
            let str2;
            let xx1;
            let xx2;
            coveragePct = Math.floor(10000 * linesCovered / linesTotal || 0);
            coverageLevel = (
                modeCoverageIgnoreFile
                ? "coverageIgnore"
                : coveragePct >= 8000
                ? "coverageHigh"
                : coveragePct >= 5000
                ? "coverageMedium"
                : "coverageLow"
            );
            coveragePct = Number(coveragePct / 100).toFixed(2);
            if (modeIndex && ii === 0) {
                fill = (

// Badge-color rgb-red.

                    "#" + Math.round(
                        (100 - Number(coveragePct)) * 2.21
                    ).toString(16).padStart(2, "0") +

// Badge-color rgb-green.

                    Math.round(
                        Number(coveragePct) * 2.21
                    ).toString(16).padStart(2, "0") +

// Badge-color rgb-blue.

                    "00"
                );
                str1 = "coverage";
                str2 = coveragePct + " %";
                xx1 = 6 * str1.length + 20;
                xx2 = 6 * str2.length + 20;

// Fs - write coverage_badge.svg.

                promiseList.push(fsWriteFileWithParents((
                    coverageDir + "coverage_badge.svg"
                ), String(`
<svg height="20" width="${xx1 + xx2}" xmlns="http://www.w3.org/2000/svg">
<rect fill="#555" height="20" width="${xx1 + xx2}"/>
<rect fill="${fill}" height="20" width="${xx2}" x="${xx1}"/>
<g
    fill="#fff"
    font-family="verdana, geneva, dejavu sans, sans-serif"
    font-size="11"
    font-weight="bold"
    text-anchor="middle"
>
<text x="${0.5 * xx1}" y="14">${str1}</text>
<text x="${xx1 + 0.5 * xx2}" y="14">${str2}</text>
</g>
</svg>
                `).trim() + "\n"));
                pathname = "";
            }
            txt += (
                "| " +
                String("./" + pathname).padEnd(padPathname, " ") + " | " +
                String(
                    modeCoverageIgnoreFile + " " + coveragePct + " %"
                ).padStart(padLines, " ") + " | " +
                " ".repeat(padLines) + " |\n"
            );
            txt += (
                "| " + "*".repeat(
                    Math.round(0.01 * coveragePct * padPathname)
                ).padEnd(padPathname, "_") + " | " +
                String(
                    linesCovered + " / " + linesTotal
                ).padStart(padLines, " ") + " | " +
                String(
                    (linesTotal - linesCovered) + " / " + linesTotal
                ).padStart(padLines, " ") + " |\n"
            );
            txt += txtBorder;
            pathname = htmlEscape(pathname);

// CL-37251d17 - Bugfix - Fix incorrect http-link to index.html.

            html += String(`
    <tr>
    <td class="${coverageLevel}">
            ${(
                modeIndex
                ? (
                    "<a href=\"" + (pathname || "index") + ".html\">. / " +
                    pathname + "</a><br>"
                )
                : (
                    "<a href=\"" +
                    "../".repeat(pathname.split("/").length - 1) +
                    "index.html\">. / </a>" +
                    pathname + "<br>"
                )
            )}
        <div class="percentbar">
            <div style="width: ${coveragePct}%;"></div>
        </div>
    </td>
    <td style="text-align: right;">
        ${modeCoverageIgnoreFile} ${coveragePct} %<br>
        ${linesCovered} / ${linesTotal}
    </td>
    <td style="text-align: right;">
        <br>
        ${linesTotal - linesCovered} / ${linesTotal}
    </td>
    </tr>
        `).trim() + "\n";
        });
        html += String(`
</tbody>
</table>
</div>
<!-- header end -->
        `).trim() + "\n";
        if (!modeIndex) {
            html += String(`
<!-- content start -->
<div class="content">
            `).trim() + "\n";
            lineList.forEach(function ({
                count,
                holeList,
                ignoreLine,
                line,
                startOffset
            }, ii) {
                let chunk;
                let inHole;
                let lineHtml;
                let lineId;
                lineHtml = "";
                lineId = "line_" + (ii + 1);
                switch (count) {
                case -1:
                case 0:
                    if (holeList.length === 0) {
                        lineHtml += "</span>";
                        lineHtml += "<span class=\"uncovered\">";
                        lineHtml += htmlEscape(line);
                        break;
                    }
                    line = line.split("").map(function (char) {
                        return {
                            char,
                            isHole: undefined
                        };
                    });
                    holeList.forEach(function ([
                        aa, bb
                    ]) {
                        aa = Math.max(aa - startOffset, 0);
                        bb = Math.min(bb - startOffset, line.length);
                        while (aa < bb) {
                            line[aa].isHole = true;
                            aa += 1;
                        }
                    });
                    chunk = "";
                    line.forEach(function ({
                        char,
                        isHole
                    }) {
                        if (inHole !== isHole) {
                            lineHtml += htmlEscape(chunk);
                            lineHtml += (
                                (isHole && ignoreLine)
                                ? "</span><span class=\"ignore\">"
                                : isHole
                                ? "</span><span class=\"uncovered\">"

// PR-510 - deadcode-dispelled - The branch below is live: a hole ending before
// end-of-line re-enters with <isHole> undefined, and that bare span closes it.
// Line coverage hides this, the condition above running either way:
//
// function aa(bb) {
//     return bb && bb.cc;
//               ^^^^^^^^ this hole ends at the ";", not at end-of-line
// }
// aa(0);

                                : "</span><span>"
                            );
                            chunk = "";
                            inHole = isHole;
                        }
                        chunk += char;
                    });
                    lineHtml += htmlEscape(chunk);
                    break;
                default:
                    lineHtml += htmlEscape(line);
                }
                html += String(`
<pre>
<span class="lineno">
<a href="#${lineId}" id="${lineId}">${String(ii + 1).padStart(5, " ")}.</a>
</span>
<span class="count
                ${(
                    (count <= 0 && ignoreLine)
                    ? "ignore"
                    : count <= 0
                    ? "uncovered"
                    : ""
                )}"
>
${String(count || "-0").padStart(7, " ")}
</span>
<span>${lineHtml}</span>
</pre>
                `).replace((
                    /\n/g
                ), "").trim() + "\n";
            });
            html += String(`
</div>
<!-- content end -->
            `).trim() + "\n";
        }
        html += String(`
<div class="footer">
    [
    This document was created with
    <a href="https://github.com/jslint-org/jslint">JSLint</a>
    ]
</div>
</body>
</html>
        `).trim() + "\n";

// Fs - write <file>.html.

        promiseList.push(fsWriteFileWithParents(pathname + ".html", html));
        if (!modeIndex) {
            return;
        }

// Fs - write coverage_report.txt.

        consoleError("\n" + txt);
        promiseList.push(fsWriteFileWithParents((
            coverageDir + "coverage_report.txt"
        ), txt));
    }

/*
function sentinel() {}
*/

    await moduleFsInit();
    consoleError = consoleError || console.error;
    cwd = process.cwd().replace((
        /\\/g
    ), "/") + "/";

// Init coverageDir.
// Assert coverageDir is subdirectory of cwd.

    assertOrThrow(coverageDir, "invalid coverageDir " + coverageDir);

// CL-61b11012 - coverage - Relax requirement for coverageDir to be in cwd.
//     assertOrThrow(
//         pathnameRelativeCwd(coverageDir),
//         "coverageDir " + coverageDir + " is not subdirectory of cwd " + cwd
//     );

    coverageDir = modulePath.resolve(coverageDir).replace((
        /\\/g
    ), "/") + "/";

    processArgv = processArgv.slice();
    while (processArgv[0] && processArgv[0][0] === "-") {
        processArgElem = processArgv.shift().split("=");
        processArgElem[1] = processArgElem.slice(1).join("=");
        switch (processArgElem[0]) {

// PR-371 - Add cli-option `--exclude=...`.

        case "--exclude":
            excludeList.push(processArgElem[1]);
            break;

// PR-371 - Add cli-option `--include=...`

        case "--include":
            includeList.push(processArgElem[1]);
            break;

// PR-400
// Disable default-coverage of directory `node_modules`,
// but allow override with cli-option `--include-node-modules=1`.

        case "--include-node-modules":
            modeIncludeNodeModules = !(
                /0|false|null|undefined/
            ).test(processArgElem[1]);
            break;
        }
    }

// 1. Spawn node.js program <processArgv> with coverage

    if (processArgv.length > 0) {

// Remove old coverage-files.

        await fsWriteFileWithParents(coverageDir + "/touch.txt", "");
        await Promise.all(Array.from(
            await moduleFs.promises.readdir(coverageDir)
        ).map(async function (file) {
            if ((
                /^coverage-\d+?-\d+?-\d+?\.json$/
            ).test(file)) {
                consoleError("rm file " + coverageDir + file);
                await moduleFs.promises.unlink(coverageDir + file);
            }
        }));
        exitCode = await new Promise(function (resolve) {
            let processArgv0 = processArgv[0];

// If win32 environment, then replace program npm with npm.cmd.
// Coverage-hack - Ugly-hack to get test-coverage under both win32 and linux.

            if (processArgv0 === "npm") {
                processArgv0 = process.platform
                    .replace("win32", "npm.cmd")
                    .replace(process.platform, "npm");
            }
            moduleChildProcess.spawn(
                processArgv0,
                processArgv.slice(1),
                {
                    env: {
                        ...process.env,
                        NODE_V8_COVERAGE: coverageDir
                    },

// PR-465
// https://nodejs.org/en/blog/vulnerability/april-2024-security-releases-2
// Node.js will now error with EINVAL if a .bat or .cmd file is passed to
// child_process.spawn and child_process.spawnSync without the shell option set.

                    shell: (
                        processArgv0.endsWith(".bat") ||
                        processArgv0.endsWith(".cmd")
                    ),
                    stdio: ["ignore", 1, 2]
                }
            ).on("exit", resolve);
        });
        consoleError(
            `v8CoverageReportCreate - program exited with exitCode=${exitCode}`
        );
    }

// 2. Merge JSON v8-coverage-files in <coverageDir>.

    consoleError("v8CoverageReportCreate - merging coverage files...");
    v8CoverageObj = await moduleFs.promises.readdir(coverageDir);
    v8CoverageObj = v8CoverageObj.filter(function (file) {
        return (
            /^coverage-\d+?-\d+?-\d+?\.json$/
        ).test(file);
    });
    v8CoverageObj = await Promise.all(v8CoverageObj.map(async function (file) {
        let data;
        let pathnameDict = Object.create(null);
        data = await moduleFs.promises.readFile(coverageDir + file, "utf8");
        data = JSON.parse(data);
        data.result.forEach(function (scriptCov) {
            let pathname = scriptCov.url;

// Filter out internal coverages.

            if (!pathname.startsWith("file:///")) {
                return;
            }

// Normalize pathname.

            pathname = moduleUrl.fileURLToPath(pathname);
            pathname = modulePath.resolve(pathname).replace((
                /\\/g
            ), "/");

// Filter files outside of cwd.

            if (pathname.indexOf("[") >= 0 || !pathname.startsWith(cwd)) {
                return;
            }

// Normalize pathname relative to cwd.

            pathname = pathname.slice(cwd.length);
            scriptCov.url = pathname;
            pathnameDict[pathname] = scriptCov;
        });

// PR-400 - Filter directory `node_modules`.

        if (!modeIncludeNodeModules) {
            excludeList.push("node_modules/");
        }

// PR-400 - Filter files by glob-patterns in excludeList, includeList.

        data.result = globExclude({
            excludeList,
            includeList,
            pathnameList: Object.keys(pathnameDict)
        }).pathnameList.map(function (pathname) {
            return pathnameDict[pathname];
        });
        return data;
    }));

// Merge v8CoverageObj.

    v8CoverageObj = v8CoverageListMerge(v8CoverageObj);

// Debug v8CoverageObj.

    await fsWriteFileWithParents(
        coverageDir + "v8_coverage_merged.json",
        JSON.stringify(v8CoverageObj, undefined, 1)
    );

// 3. Create html-coverage-reports in <coverageDir>.

    consoleError("v8CoverageReportCreate - creating html-coverage-report...");
    fileDict = Object.create(null);
    await Promise.all(v8CoverageObj.result.map(async function ({
        functions,
        url: pathname
    }) {
        let ignoreBlock = false;
        let lineList;
        let linesCovered;
        let linesTotal;
        let source;
        source = await moduleFs.promises.readFile(pathname, "utf8");
        lineList = [{}];

// PR-513 - One entry per line, "\r\n" being ONE terminator: /^.*$/gm also ends
// a line at "\r", so a crlf file got an empty entry after every line.

        source.replace((
            /(?<![^\n\r])(?!(?<=\r)\n)[^\n\r]*/g
        ), function (line, startOffset) {
            if (line === "/*coverage-disable*/") {
                ignoreBlock = true;
            }
            lineList[lineList.length - 1].endOffset = startOffset - 1;
            lineList.push({
                count: -1,
                endOffset: 0,
                holeList: [],
                ignoreLine: (
                    ignoreBlock || line.endsWith("//coverage-ignore-line")
                ),
                line,
                startOffset
            });
            if (line === "/*coverage-enable*/") {
                ignoreBlock = false;
            }
            return "";
        });
        lineList.shift();
        lineList[lineList.length - 1].endOffset = source.length;
        functions.reverse().forEach(function ({
            ranges
        }) {
            ranges.reverse().forEach(function ({
                count,
                endOffset,
                startOffset
            }, ii, list) {
                lineList.forEach(function (elem) {
                    if (!(
                        (
                            elem.startOffset <= startOffset &&
                            startOffset <= elem.endOffset
                        ) || (
                            elem.startOffset <= endOffset &&
                            endOffset <= elem.endOffset
                        ) || (
                            startOffset <= elem.startOffset &&
                            elem.endOffset <= endOffset
                        )
                    )) {
                        return;
                    }

// Handle tree-root.

                    if (ii + 1 === list.length) {
                        if (elem.count === -1) {
                            elem.count = count;
                        }
                        return;
                    }

// Handle tree-children.

                    if (elem.count !== 0) {
                        elem.count = Math.max(count, elem.count);
                    }
                    if (count === 0) {
                        elem.count = 0;
                        elem.holeList.push([
                            startOffset, endOffset
                        ]);
                    }
                });
            });
        });
        linesTotal = lineList.length;
        linesCovered = 0;
        lineList.forEach(function ({
            count,
            ignoreLine
        }) {
            linesCovered += count > 0 || ignoreLine;
        });
        await moduleFs.promises.mkdir((
            modulePath.dirname(coverageDir + pathname)
        ), {
            recursive: true
        });
        fileDict[pathname] = {
            lineList,
            linesCovered,
            linesTotal,
            modeCoverageIgnoreFile: (
                (
                    /^\/\*coverage-ignore-file\*\/$/m
                ).test(source.slice(0, 65536))
                ? "(ignore)"
                : ""
            ),
            pathname
        };
        htmlRender({
            fileList: [
                fileDict[pathname]
            ],
            lineList,
            pathname: coverageDir + pathname
        });
    }));
    htmlRender({
        fileList: Object.keys(fileDict).sort().map(function (pathname) {
            return fileDict[pathname];
        }),
        modeIndex: true,
        pathname: coverageDir + "index"
    });
    await Promise.all(promiseList);
    assertOrThrow(
        exitCode === 0,
        "v8CoverageReportCreate - nonzero exitCode " + exitCode
    );
}

/*
function sentinel() {}
*/

// Export jslint as cjs/esm.

jslint_export = Object.freeze(
    Object.assign(
        jslint,
        {
            assertErrorThrownAsync,
            assertJsonEqual,
            assertOrThrow,
            debugInline,
            fsWriteFileWithParents,
            globExclude,
            htmlEscape,
            jslint,
            jslint_apidoc,
            jslint_charset_ascii,
            jslint_cli,
            jslint_edition,
            jslint_phase1_split,
            jslint_phase2_lex,
            jslint_phase3_parse,
            jslint_phase4_walk,
            jslint_phase5_whitage,
            jslint_phase6_autofix,
            jslint_report,
            jstestDescribe,
            jstestIt,
            moduleFsInit,
            noop,
            objectDeepCopyWithKeysSorted,
            v8CoverageListMerge,
            v8CoverageReportCreate
        }
    )
);
// module.exports = jslint_export;              // Export jslint as cjs.
export default Object.freeze(jslint_export);    // Export jslint as esm.
jslint_import_meta_url = import.meta.url;

// Run jslint_cli.
jslint_cli({});

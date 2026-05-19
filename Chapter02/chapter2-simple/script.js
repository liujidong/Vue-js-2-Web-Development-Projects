//Vue.filter('date', time => moment(time).format('DD/MM/YY, HH:mm'))

// New VueJS instance
const app = Vue.createApp({
  name: 'notebook',

  // CSS selector of the root DOM element
  // el: '#notebook',

  // Some data
  data () {
    return {
      // content: 'This is a note',
      //content: localStorage.getItem('content') || 'You can write in **markdown**',
      notes: JSON.parse(localStorage.getItem('notes')) || [],
      // 选中笔记的ID
      selectedId: localStorage.getItem('selected-id') || null
    }
  },

  // Computed properties
  computed: {
    notePreview () {
      // Markdown rendered to HTML
      //return marked.parse(this.content)
      return this.selectedNote ? marked.parse(this.selectedNote.content) : ''
    },
    buttonTitle(){
      return this.notes.length + ' note(s) already';
    },
    selectedNote(){
      // if(this.notes.length==0){
      //   this.addNote();
      //   this.selectNote(this.notes[0]);
      // }
      //返回与selectedId匹配的笔记
      var note = this.notes.find(note => note.id === this.selectedId);
      if(note==null){return null}
      note.createdStr = moment(note.created).format('DD/MM/YY, HH:mm');
      return note;
    },
    sortedNotes(){
      return this.notes.slice()
      .sort((a,b) => a.created - b.created)
      .sort((a,b) => (a.favorite === b.favorite) ? 0 : a.favorite ? -1 : 1)
    },
    linesCount(){
      if(this.selectedNote){
        //计算换行符的个数
        return this.selectedNote.content.split(/\r\n|\r|\n/).length
      }
    },
    wordsCount(){
      if(this.selectedNote){
        var s = this.selectedNote.content
        //将换行符转换为空格
        s = s.replace(/\n/g,' ')
        //排除开头和结尾的空格
        s = s.replace(/(^s\s*)|(\s*$)/gi,'')
        //将多个重复空格转换为一个
        s = s.replace(/\s\s+/gi,' ')
        // 返回空格分割后的数量
        return s.split(' ').length
      }
    },
    charactersCount(){
      if(this.selectedNote){
        return this.selectedNote.content.split('').length
      }
    }
  },

  // Change watchers
  watch: {
    /*content: {
      handler (val, oldVal) {
        console.log('new note:', val, 'old note:', oldVal)
        localStorage.setItem('content', val)
      },
      immediate: true,
    },*/

    /*content (val) {
      localStorage.setItem('content', val)
    },*/

    /*content: {
      handler: 'saveNote',
    },*/

    //content: 'saveNote',
    //notes:  'saveNotes'
    notes:  {
      //方法名
      handler:  'saveNotes',
      //需要使用这个选项来监听数组中每个笔记属性的变化
      deep: true
    },
    //保存选中项
    selectedId(val){
      localStorage.setItem('selected-id',val);
      console.log("watch selectedId:"+val);
    }
  },

  methods: {
    // saveNote (val, oldVal) {
    //   console.log('new note:', val, 'old note:', oldVal)
    //   console.log('saving note:', this.content)
    //   localStorage.setItem('content', this.content)
    //   this.reportOperation('saving');//调用另外的方法打印信息
    // },
    reportOperation (opName) {
      console.log('The', opName, 'operation was completed!')
    },
    // 用一些默认值添加一条笔记
    addNote(){
      const time = Date.now()
      // 新笔记的默认值
      const note = {
        id: String(time),
        title:  'New note '+ (this.notes.length + 1),
        content:  '**Hi!** This notebook is using [markdown](https://github.com/adam-p/markdown-here/wiki/Markdown-Cheatsheet) for formatting!',
        created:  time,
        favorite: false
      }
      this.notes.push(note)
    },
    selectNote(note){
      this.selectedId = note.id;
      console.log(this.selectedNote);
    },
    saveNotes(){
      //保存前不要忘记把对象转成JSON字符串
      localStorage.setItem("notes",JSON.stringify(this.notes));
      console.log('Notes saved!',new Date());
    },
    removeNote(){
      if(this.selectedNote && confirm('Delete the note?')){
        const index = this.notes.indexOf(this.selectedNote);
        if(index !== -1){
          this.notes.splice(index, 1);
          this.selectedId=null;
        }
      }
    },
    favoriteNote(){
      //console.log(this.selectNote.favorite);
      //this.selectNote.favorite = !this.selectNote.favorite; 
      //this.selectNote.favorite ^= true;// this.selectNote.favorite ^ true
      this.notes.find(note => note.id === this.selectedId).favorite ^= true;
      //console.log(this.selectNote.favorite);
    }
  },

  /* created () {
    this.content = localStorage.getItem('content') || 'You can write in **markdown**'
  }, */
}).mount('#notebook');
//app.config.globalProperties.$moment = moment
